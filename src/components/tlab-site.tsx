import { Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Braces,
  ChartNoAxesCombined,
  Code2,
  Database,
  Menu,
  Workflow,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import founderPortrait from "@/assets/teboho-moloi.jpg.asset.json";
import tlabLogo from "@/assets/tlab-logo.png.asset.json";
import { ServiceRecommender } from "@/components/service-recommender";
import { serviceDivisions, type ServiceDivisionId } from "@/lib/service-divisions";

const serviceIcons: Record<ServiceDivisionId, LucideIcon> = {
  "custom-software-development": Code2,
  "ai-machine-learning": Blocks,
  "data-engineering-analytics": ChartNoAxesCombined,
  "enterprise-automation": Workflow,
};

const services = serviceDivisions.map((division, index) => ({
  ...division,
  number: String(index + 1).padStart(2, "0"),
  icon: serviceIcons[division.id],
}));

const navigation = [
  { label: "Home", to: "/" as const },
  { label: "Services", to: "/services" as const },
  { label: "Case studies", to: "/case-studies" as const },
  { label: "For funders", to: "/funder" as const },
  { label: "Our founder", to: "/about" as const },
  { label: "Contact", to: "/contact" as const },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand-lockup" to="/" aria-label="T-Lab Custom Software home">
          <img className="brand-mark" src={tlabLogo.url} alt="" />
          <span className="brand-wordmark">
            <span>T-LAB</span>
            <span>Custom Software</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.label} to={item.to} activeProps={{ className: "nav-link active" }} className="nav-link">
              {item.label}
            </Link>
          ))}
          <Link className="nav-contact" to="/contact" hash="contact-email">
            Start a conversation <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </nav>
        <details className="mobile-nav">
          <summary aria-label="Open navigation"><Menu className="menu-open" aria-hidden="true" /><X className="menu-close" aria-hidden="true" /></summary>
          <nav className="mobile-nav-panel" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link key={item.label} to={item.to} className="mobile-nav-link">
                {item.label}<ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="footer-brand" to="/" aria-label="T-Lab Custom Software home">
          <img src={tlabLogo.url} alt="" />
          <span>T-Lab Custom Software</span>
        </Link>
        <p>Thoughtful technology. Better ways forward.</p>
        <span className="footer-hashtag">#BuildingFirmOfTheFuture</span>
        <span className="footer-copyright">© 2026 T-Lab</span>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-frame">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

function SectionIntro({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <div className="section-intro">
      <span className="section-kicker"><span>{index}</span>{label}</span>
      <h2>{title}</h2>
    </div>
  );
}

function ServiceCard({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon;
  return (
    <article className="service-card" id={`service-${service.id}`}>
      <div className="service-card-top">
        <span className="service-number">{service.number}</span>
        <Icon aria-hidden="true" className="service-icon" size={22} strokeWidth={1.6} />
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <span className="service-detail">{service.detail}</span>
    </article>
  );
}

export function HomePage() {
  return (
    <SiteLayout>
      <section className="home-hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="hero-overline"><span className="status-dot" />Software for a world in motion</p>
            <h1>Make work simpler.<br /><span>Make progress practical.</span></h1>
            <p className="hero-description">T-Lab brings custom software, AI, data and automation together around real business needs—helping teams streamline work, use information clearly and make better-informed decisions.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/contact" hash="contact-email">Let’s talk about your idea <ArrowUpRight aria-hidden="true" size={17} /></Link>
              <Link className="text-link text-link-light" to="/services">Explore what we do <ArrowRight aria-hidden="true" size={16} /></Link>
            </div>
            <p className="hero-hashtag">#BuildingFirmOfTheFuture</p>
          </div>

          <div className="hero-art" aria-label="Diagram of software, data, AI and automation working together" role="img">
            <div className="art-topline"><span>BETTER SYSTEMS, BUILT TOGETHER</span><span>01—04</span></div>
            <div className="art-grid-lines" />
            <div className="orbit orbit-outer" /><div className="orbit orbit-inner" />
            <div className="art-center"><img src={tlabLogo.url} alt="" /><span>Intelligent<br />solutions</span></div>
            <div className="art-node node-code"><Code2 aria-hidden="true" /><span>Software</span></div>
            <div className="art-node node-data"><Database aria-hidden="true" /><span>Data</span></div>
            <div className="art-node node-ai"><Blocks aria-hidden="true" /><span>AI & ML</span></div>
            <div className="art-node node-auto"><Workflow aria-hidden="true" /><span>Automation</span></div>
            <div className="art-bottomline"><span>BUILT AROUND YOUR BUSINESS</span><ArrowDownRight aria-hidden="true" size={17} /></div>
          </div>
        </div>
        <div className="hero-bottom"><span>01 / A better way to build</span><span>Independent thinking. Practical technology.</span></div>
      </section>

      <section className="intro-band">
        <div className="intro-band-inner">
          <p className="eyebrow">A little less Silicon Valley mythology</p>
          <h2>No garage legend.<br /><span>Just good ideas, made useful.</span></h2>
          <div className="intro-band-copy">
            <p>We believe technology should make everyday work clearer, calmer and more capable. T-Lab pairs practical software craft with intelligent business solutions—built around people, not the other way around.</p>
            <Link className="text-link" to="/about">Meet the founder <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="services-preview">
        <div className="section-heading-row">
          <SectionIntro index="01" label="What we do" title="Four ways to move forward." />
          <Link className="text-link services-all-link" to="/services">See all services <ArrowRight aria-hidden="true" size={16} /></Link>
        </div>
        <div className="service-grid">{services.map((service) => <ServiceCard key={service.number} service={service} />)}</div>
      </section>

      <section className="case-study-preview">
        <div className="case-study-preview-inner">
          <div className="case-study-preview-copy">
            <p className="eyebrow">Featured project · Carpentry Shop</p>
            <h2>Keep order progress<br /><span>clear and visible.</span></h2>
            <p>A focused web application for managing carpentry orders and tracking whether each one is complete.</p>
            <Link className="text-link text-link-light" to="/case-studies">Read the case study <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
          <div className="case-study-preview-flow" role="img" aria-label="Order placed, progress tracked, completion recorded">
            <div><span>01</span><strong>Order placed</strong></div>
            <ArrowRight aria-hidden="true" />
            <div><span>02</span><strong>Progress tracked</strong></div>
            <ArrowRight aria-hidden="true" />
            <div><span>03</span><strong>Completion recorded</strong></div>
          </div>
        </div>
      </section>

      <section className="home-founder-band">
        <div className="founder-mini-image"><img src={founderPortrait.url} alt="Teboho Moloi, founder of T-Lab Custom Software" /></div>
        <div className="founder-mini-copy">
          <p className="eyebrow">Built on hands-on experience</p>
          <h2>Business thinking.<br />Builder’s perspective.</h2>
          <p>Meet Teboho Moloi—BI and SQL developer, software builder and the founder behind T-Lab.</p>
          <Link className="text-link" to="/about">Get to know Teboho <ArrowRight aria-hidden="true" size={16} /></Link>
        </div>
        <span className="founder-band-mark" aria-hidden="true">T—L</span>
      </section>

      <ContactStrip />
    </SiteLayout>
  );
}

export function ServicesPage() {
  return (
    <SiteLayout>
      <section className="inner-hero">
        <p className="hero-overline"><span className="status-dot" />Where ideas meet implementation</p>
        <h1>Technology that<br /><span>works harder for you.</span></h1>
        <p>From the first sketch to the last data point, T-Lab brings software, AI, data and automation together around real business needs.</p>
        <a className="text-link text-link-light service-finder-hero-link" href="#service-finder">Find your best fit <ArrowDownRight aria-hidden="true" size={16} /></a>
      </section>
      <section className="service-finder-section" id="service-finder">
        <div className="service-finder-intro">
          <span className="section-kicker"><span>AI</span>Service finder</span>
          <h2>Turn a business challenge into a clear next step.</h2>
          <p>Describe what’s getting in the way. Get a T-Lab division recommendation and an inquiry draft you can shape before sending.</p>
        </div>
        <ServiceRecommender />
      </section>
      <section className="services-page-section">
        <SectionIntro index="01" label="Our capabilities" title="Four disciplines. One joined-up approach." />
        <div className="service-grid service-grid-large">{services.map((service) => <ServiceCard key={service.number} service={service} />)}</div>
      </section>
      <section className="approach-band">
        <div><p className="eyebrow">A practical point of view</p><h2>Start with the problem.<br /><span>Choose the right technology.</span></h2></div>
        <p>Great solutions don’t start with a trend. They start by understanding the work, the people and the data—then choosing the simplest useful way to make things better.</p>
      </section>
      <ContactStrip />
    </SiteLayout>
  );
}

export function AboutPage() {
  return (
    <SiteLayout>
      <section className="inner-hero about-hero">
        <p className="hero-overline"><span className="status-dot" />A founder-led software practice</p>
        <h1>Curiosity, with<br /><span>a practical streak.</span></h1>
        <p>T-Lab Custom Software explores better ways to work—building intelligent business solutions that are useful in the real world.</p>
      </section>
      <section className="founder-profile">
        <div className="founder-photo-wrap"><img src={founderPortrait.url} alt="Teboho Moloi, founder of T-Lab Custom Software" /><span className="photo-caption">Teboho Moloi · Founder</span></div>
        <div className="founder-profile-copy">
          <p className="eyebrow">The person behind T-Lab</p>
          <h2>Meet Teboho<br /><span>Moloi.</span></h2>
          <p className="founder-lead">A software developer with a data-first mind and a bias for solving useful problems.</p>
          <p>Teboho is a Microsoft-certified SQL and BI developer with more than four years of experience across software development, business analysis, reporting and data. His work spans internal web applications, database development, business intelligence and practical machine-learning projects.</p>
          <p>He holds an MCSA in SQL Server 2016 Database Development and a BSc in IT in Business Systems, and is completing an Advanced Diploma in Computer Science at Tshwane University of Technology.</p>
          <div className="founder-skill-list"><span>T-SQL & Power BI</span><span>Software development</span><span>Machine learning</span><span>Data engineering</span></div>
        </div>
      </section>
      <section className="principles-band">
        <SectionIntro index="02" label="How we think" title="Build with purpose. Keep it human." />
        <div className="principle-list">
          <article><span>01</span><h3>Stay curious</h3><p>Keep exploring ideas that can make a meaningful difference.</p></article>
          <article><span>02</span><h3>Make it useful</h3><p>Choose clear, maintainable solutions for actual business needs.</p></article>
          <article><span>03</span><h3>Grow with intent</h3><p>Use technology to create better possibilities for people and teams.</p></article>
        </div>
      </section>
      <ContactStrip />
    </SiteLayout>
  );
}

export function ContactPage() {
  return (
    <SiteLayout>
      <section className="contact-page">
        <div className="contact-page-copy">
          <p className="hero-overline"><span className="status-dot" />Good work begins with a conversation</p>
          <h1>What could work<br /><span>better for you?</span></h1>
          <p>Tell us what you’re building, what feels stuck, or what you’d love to make possible. We’ll start with the problem and take it from there.</p>
          <a id="contact-email" className="button button-primary contact-email" href="mailto:tebohosrmoloi@gmail.com?subject=Let%E2%80%99s%20talk%20about%20my%20idea">Email T-Lab <ArrowUpRight aria-hidden="true" size={18} /></a>
          <a className="contact-small-note contact-email-address" href="mailto:tebohosrmoloi@gmail.com">tebohosrmoloi@gmail.com</a>
        </div>
        <div className="contact-side-note"><span className="contact-side-mark"><Braces aria-hidden="true" size={30} strokeWidth={1.3} /></span><p>Have a rough idea?</p><p className="contact-side-large">That’s a<br />great place<br />to start.</p><span className="contact-side-hashtag">#BuildingFirmOfTheFuture</span></div>
      </section>
      <ContactStrip compact />
    </SiteLayout>
  );
}

export function FunderPage() {
  return (
    <SiteLayout>
      <section className="inner-hero funder-hero">
        <div className="funder-hero-copy">
          <p className="hero-overline"><span className="status-dot" />A board-level view of T-Lab</p>
          <h1>T-Lab builds<br /><span>better ways to work.</span></h1>
          <p>We turn business challenges into purposeful software, AI, data and automation—designed around the people and processes that make an organization work.</p>
          <Link className="button button-primary funder-hero-cta" to="/contact" hash="contact-email">Discuss a business priority <ArrowUpRight aria-hidden="true" size={17} /></Link>
        </div>
        <div className="funder-hero-capabilities" aria-label="T-Lab capabilities">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div className="funder-capability" key={service.id}>
                <span>{service.number}</span>
                <Icon aria-hidden="true" size={18} strokeWidth={1.6} />
                <strong>{service.title}</strong>
              </div>
            );
          })}
        </div>
      </section>

      <section className="funder-mission-band">
        <p className="eyebrow">Our mission</p>
        <h2>Make work simpler.<br /><span>Make progress practical.</span></h2>
        <p>T-Lab explores better ways to work and builds intelligent business solutions that help organizations use technology with purpose. The starting point is not a trend—it is a real need, understood in its operating context.</p>
      </section>

      <section className="services-page-section funder-services-section">
        <SectionIntro index="01" label="Service portfolio" title="Four capabilities. One business-first approach." />
        <div className="service-grid service-grid-large">{services.map((service) => <ServiceCard key={service.number} service={service} />)}</div>
      </section>

      <section className="funder-value-band">
        <div className="funder-value-inner">
          <SectionIntro index="02" label="Potential organizational value" title="Technology should earn its place." />
          <div className="funder-value-list">
            <article>
              <span>01</span>
              <h3>Fit the way work happens</h3>
              <p>Purpose-built applications and integrations can reflect an organization’s processes, systems and users rather than force a generic workflow.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Make information more useful</h3>
              <p>Reliable data foundations and clear analytics can help teams see what is happening and support better-informed decisions.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Free capacity for meaningful work</h3>
              <p>Automation can reduce repetitive steps, giving people more room to focus on work that needs their judgment and expertise.</p>
            </article>
            <article>
              <span>04</span>
              <h3>Apply intelligence with intent</h3>
              <p>AI and machine learning can be considered for defined needs such as prediction, classification and intelligent automation.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="funder-board-lens">
        <div>
          <p className="eyebrow">A practical starting point</p>
          <h2>Begin with a priority.<br /><span>Agree what better looks like.</span></h2>
        </div>
        <p>A first discussion can clarify the business need, the current process, the available data and the constraints. From there, T-Lab and the organization can consider a proportionate next step and how its usefulness would be assessed.</p>
      </section>

      <section className="contact-strip contact-strip-compact funder-contact-strip">
        <div><p className="eyebrow">The next step</p><h2>Let’s explore a business<br /><span>priority together.</span></h2></div>
        <Link className="button button-light" to="/contact" hash="contact-email">Start a conversation <ArrowUpRight aria-hidden="true" size={17} /></Link>
      </section>
    </SiteLayout>
  );
}

export function CaseStudiesPage() {
  return (
    <SiteLayout>
      <section className="inner-hero case-study-hero">
        <p className="hero-overline"><span className="status-dot" />Featured project · Carpentry Shop</p>
        <h1>Keep order progress<br /><span>clear and visible.</span></h1>
        <p className="case-study-deck">A web application for managing carpentry orders and tracking their completion status. Completion email notifications are described in the project, but email sending is currently inactive.</p>
        <div className="case-study-meta">
          <div><span>Project</span><strong>Carpentry Shop</strong></div>
          <div><span>Focus</span><strong>Order tracking</strong></div>
          <div><span>Built with</span><strong>.NET Core 6 · SQLite</strong></div>
        </div>
      </section>

      <section className="case-study-flow-section">
        <div className="case-study-flow-intro">
          <span className="section-kicker"><span>01</span>THE EXPERIENCE</span>
          <h2>Order work,<br /><span>easy to follow.</span></h2>
          <p>The project focuses on the everyday job of managing carpentry orders and seeing whether work is complete.</p>
        </div>
        <div className="case-study-flow-steps">
          <article className="case-study-flow-step">
            <span className="case-study-step-number">01</span>
            <Braces aria-hidden="true" />
            <div><h3>Manage an order</h3><p>Keep carpentry orders in a dedicated web application.</p></div>
          </article>
          <article className="case-study-flow-step">
            <span className="case-study-step-number">02</span>
            <Blocks aria-hidden="true" />
            <div><h3>Track completion</h3><p>Record whether the order is complete so its progress is easier to follow.</p></div>
          </article>
          <article className="case-study-flow-step">
            <span className="case-study-step-number">03</span>
            <ArrowUpRight aria-hidden="true" />
            <div><h3>Plan a completion notice</h3><p>The project includes a completion notification concept; its email-sending capability is currently inactive.</p></div>
          </article>
        </div>
      </section>

      <section className="case-study-story">
        <div className="case-study-story-heading">
          <p className="eyebrow">The project, in brief</p>
          <h2>A practical answer to an everyday workflow.</h2>
          <p>Carpentry Shop was built around order management and completion tracking rather than serving as a technology demo. No measured time or cost savings are claimed.</p>
        </div>
        <div className="case-study-story-list">
          <article><span>01 / Challenge</span><div><h3>Keep orders moving</h3><p>Employees needed a practical way to manage carpentry orders and track whether each order was complete.</p></div></article>
          <article><span>02 / Approach</span><div><h3>Focus on the order lifecycle</h3><p>The application centers on the work itself: recording carpentry orders and keeping completion status visible.</p></div></article>
          <article><span>03 / Solution</span><div><h3>A focused order-tracking web app</h3><p>Built with .NET Core 6 and SQLite, the web application manages carpentry orders and records whether they are complete.</p></div></article>
          <article><span>04 / Working result</span><div><h3>Order status in one place</h3><p>The delivered functionality is order management and completion tracking. Email sending is inactive, and no performance figures are claimed.</p></div></article>
        </div>
      </section>

      <section className="case-study-secondary">
        <div className="case-study-secondary-intro">
          <div className="case-study-secondary-copy">
            <p className="eyebrow">Portfolio project · Farm Wise Helper</p>
            <h2>Farming guidance shaped<br /><span>around the farm.</span></h2>
            <p>A farming companion for beginner and small-scale farmers, with guidance tailored to farm type and climate region.</p>
          </div>
          <div className="case-study-secondary-flow" role="img" aria-label="Farm profile, local context, tailored farming guidance">
            <div><span>01</span><strong>Farm profile</strong></div>
            <ArrowRight aria-hidden="true" />
            <div><span>02</span><strong>Region and farm type</strong></div>
            <ArrowRight aria-hidden="true" />
            <div><span>03</span><strong>Tailored guidance</strong></div>
          </div>
        </div>
        <div className="case-study-story-list farmwise-case-story-list">
          <article><span>01 / Challenge</span><div><h3>Advice needs local context</h3><p>Farmers benefit from guidance that reflects their farm type and climate region rather than a one-size-fits-all starting point.</p></div></article>
          <article><span>02 / Approach</span><div><h3>Begin with the farmer’s profile</h3><p>The app captures farm type and regional context so the experience can organize relevant crop or livestock guidance.</p></div></article>
          <article><span>03 / Solution</span><div><h3>A companion for everyday planning</h3><p>The project combines a personalized dashboard, AI-assisted chat, farm-task reminders and multi-region crop and livestock guidance.</p></div></article>
          <article><span>04 / Working result</span><div><h3>Guidance and reminders in one app</h3><p>A full-stack web application brings farm profiles, practical guidance and reminders together. No farm-level results or impact figures are claimed.</p></div></article>
        </div>
      </section>

      <section className="case-study-next-step">
        <div><p className="eyebrow">Start with your priority</p><h2>What could work<br /><span>better for your team?</span></h2></div>
        <Link className="button button-primary" to="/contact" hash="contact-email">Talk through a challenge <ArrowUpRight aria-hidden="true" size={17} /></Link>
      </section>
      <ContactStrip compact />
    </SiteLayout>
  );
}

function ContactStrip({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "contact-strip contact-strip-compact" : "contact-strip"}>
      <div><p className="eyebrow">Your next chapter can start here</p><h2>Let’s make a good idea<br /><span>work for your business.</span></h2></div>
      <Link className="button button-light" to="/contact" hash="contact-email">Start a conversation <ArrowUpRight aria-hidden="true" size={17} /></Link>
    </section>
  );
}