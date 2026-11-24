import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, ArrowUpRight, Check, Copy, LoaderCircle, RotateCcw, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { recommendServiceDivision } from "@/lib/service-recommendation.functions";
import {
  buildInquiryMailto,
  normalizeRecommendation,
  recommendationInputSchema,
  serviceDivisions,
  type ServiceRecommendation,
} from "@/lib/service-divisions";

export function ServiceRecommender() {
  const requestRecommendation = useServerFn(recommendServiceDivision);
  const [challenge, setChallenge] = useState("");
  const [recommendation, setRecommendation] = useState<ServiceRecommendation | null>(null);
  const [inquirySubject, setInquirySubject] = useState("");
  const [inquiryBody, setInquiryBody] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  const division = recommendation
    ? serviceDivisions.find((service) => service.id === recommendation.divisionId)
    : undefined;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setCopyMessage("");

    const parsed = recommendationInputSchema.safeParse({ challenge });
    if (!parsed.success) {
      setErrorMessage("Please describe the business challenge in at least 20 characters.");
      return;
    }

    setRecommendation(null);
    setIsPending(true);
    try {
      const result = await requestRecommendation({ data: parsed.data });
      if (!result.ok) {
        setErrorMessage(result.error);
        return;
      }

      const normalized = normalizeRecommendation(result.recommendation);
      if (!normalized) {
        setErrorMessage("We couldn’t match that response to a T-Lab service. Please try again.");
        return;
      }

      setRecommendation(normalized);
      setInquirySubject(normalized.inquirySubject);
      setInquiryBody(normalized.inquiryBody);
    } catch {
      setErrorMessage("We couldn’t create a recommendation just now. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  async function copyInquiry() {
    try {
      await navigator.clipboard.writeText(`${inquirySubject}\n\n${inquiryBody}`);
      setCopyMessage("Inquiry copied.");
    } catch {
      setCopyMessage("Copy isn’t available here. You can select the draft text above.");
    }
  }

  function startOver() {
    setChallenge("");
    setRecommendation(null);
    setInquirySubject("");
    setInquiryBody("");
    setErrorMessage("");
    setCopyMessage("");
  }

  return (
    <div className="service-recommender">
      <form className="service-recommender-form" onSubmit={handleSubmit}>
        <label className="service-recommender-label" htmlFor="business-challenge">
          What business challenge are you working through?
        </label>
        <p className="service-recommender-hint" id="business-challenge-hint">
          Share the problem and what you’d like to improve.
        </p>
        <textarea
          id="business-challenge"
          className="service-recommender-textarea"
          aria-describedby="business-challenge-hint challenge-count"
          value={challenge}
          maxLength={2500}
          onChange={(event) => setChallenge(event.target.value)}
          placeholder="For example: Our team spends hours each week bringing together reports from several systems."
          rows={5}
          required
        />
        <div className="service-recommender-form-bottom">
          <span className="service-recommender-count" id="challenge-count">
            {challenge.length} / 2,500
          </span>
          <Button type="submit" className="service-ai-submit" disabled={isPending || !challenge.trim()}>
            {isPending ? (
              <><LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" /> Finding a fit…</>
            ) : (
              <>Recommend a service <Sparkles aria-hidden="true" /></>
            )}
          </Button>
        </div>
        {errorMessage ? <p className="service-recommender-error" role="alert">{errorMessage}</p> : null}
      </form>

      {isPending ? (
        <div className="service-recommender-pending" role="status" aria-live="polite">
          <span className="status-dot" />Reviewing the challenge against T-Lab’s four service divisions…
        </div>
      ) : null}

      {recommendation && division ? (
        <section className="recommendation-result" aria-labelledby="recommendation-heading" aria-live="polite">
          <div className="recommendation-topline">
            <span className="recommendation-kicker"><span className="status-dot" />A strong place to start</span>
            <Button type="button" variant="ghost" size="icon" className="recommendation-reset" onClick={startOver} aria-label="Start over" title="Start over">
              <RotateCcw aria-hidden="true" />
            </Button>
          </div>
          <h3 id="recommendation-heading">{division.title}</h3>
          <p className="recommendation-explanation">{recommendation.explanation}</p>
          <a className="recommendation-service-link" href={`#service-${division.id}`}>
            Review this division <ArrowRight aria-hidden="true" size={15} />
          </a>

          <div className="inquiry-draft">
            <div className="inquiry-draft-heading">
              <div>
                <span className="inquiry-draft-kicker">Your inquiry draft</span>
                <p>Make it yours before you send it.</p>
              </div>
              <span className="draft-editable">Editable</span>
            </div>
            <label className="draft-field-label" htmlFor="inquiry-subject">Subject</label>
            <input
              id="inquiry-subject"
              className="inquiry-subject-input"
              value={inquirySubject}
              maxLength={120}
              onChange={(event) => setInquirySubject(event.target.value)}
            />
            <label className="draft-field-label" htmlFor="inquiry-body">Message</label>
            <textarea
              id="inquiry-body"
              className="inquiry-body-input"
              value={inquiryBody}
              maxLength={2400}
              rows={6}
              onChange={(event) => setInquiryBody(event.target.value)}
            />
            <div className="inquiry-draft-actions">
              <Button asChild className="service-ai-email-button">
                <a href={buildInquiryMailto(inquirySubject, inquiryBody)}>
                  Open email draft <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <Button type="button" variant="outline" className="service-ai-copy-button" onClick={copyInquiry}>
                {copyMessage === "Inquiry copied." ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                Copy draft
              </Button>
            </div>
            {copyMessage ? <p className="copy-draft-status" role="status">{copyMessage}</p> : null}
            <p className="draft-send-note">Nothing is sent until you choose to send it from your email app.</p>
          </div>
        </section>
      ) : null}
    </div>
  );
}