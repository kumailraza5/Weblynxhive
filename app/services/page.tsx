import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Code2,
  Globe,
  Layers,
  Scissors,
  ShoppingBag,
} from "lucide-react";
import { absoluteUrl, buildPageMetadata } from "../../lib/seo";
import { services, servicePath, type ServiceSlug } from "../services-data";

export const metadata = buildPageMetadata({
  title: "Web, Shopify & Creative Services",
  description:
    "Explore Weblynx Hive's Shopify, website and software development, video editing, digital marketing and social media services. Based in Pakistan, working worldwide.",
  path: "/services/",
});

const icons = {
  "shopify-development": ShoppingBag,
  "video-editing": Scissors,
  "custom-software-development": Code2,
  "web-development": Globe,
  "digital-marketing": BarChart3,
  "social-media-management": Layers,
} satisfies Record<ServiceSlug, typeof ShoppingBag>;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services/") },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className="sv-hero sv-hub-hero">
        <div className="sv-wrap">
          <nav className="sv-breadcrumb" aria-label="Breadcrumb">
            <ol><li><Link href="/">Home</Link></li><li aria-current="page">Services</li></ol>
          </nav>
          <span className="sv-eyebrow">THE WORK WE DO</span>
          <h1>Digital services.<br /><span>Made to work together.</span></h1>
          <p className="sv-lead">A better storefront. A clearer story. Software that fits the way you work. Bring us one focused task or a connected project, and we’ll shape the scope around what you need.</p>
          <div className="sv-hero-links">
            <Link href="/#contact" className="sv-button">Talk through your project <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link href="/#work" className="sv-text-link">Explore our work <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="sv-wrap sv-section" aria-labelledby="services-heading">
        <div className="sv-section-heading">
          <div><span className="sv-eyebrow">CHOOSE YOUR STARTING POINT</span><h2 id="services-heading">The right expertise<br /><span>for the next step.</span></h2></div>
          <p>Development, content and marketing support, with a clear brief and a review process you’re part of.</p>
        </div>
        <div className="sv-services-grid">
          {services.map((service, index) => {
            const Icon = icons[service.slug];
            return (
              <article className={`sv-service-card${index < 2 ? " sv-service-card-featured" : ""}`} key={service.slug}>
                <div className="sv-card-top"><span className="sv-service-icon"><Icon size={25} aria-hidden="true" /></span><span className="sv-card-number">0{index + 1}</span></div>
                <span className="sv-card-category">{service.category}</span>
                <h3><Link href={servicePath(service.slug)}>{service.title}</Link></h3>
                <p>{service.summary}</p>
                <ul className="sv-card-tags" aria-label={`${service.shortTitle} capabilities`}>
                  {service.deliverables.slice(0, 3).map((item) => <li key={item.title}>{item.title}</li>)}
                </ul>
                <Link className="sv-card-link" href={servicePath(service.slug)}>Explore the service <ArrowUpRight size={18} aria-hidden="true" /></Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="sv-remote-band">
        <div className="sv-wrap sv-remote-grid">
          <div><span className="sv-eyebrow">PAKISTAN → WORLDWIDE</span><h2>Good collaboration<br /><span>travels well.</span></h2></div>
          <div>
            <p>Weblynx Hive is based in Pakistan and works remotely with businesses, founders and creators. We agree a communication and review schedule around the project and your time zone.</p>
            <p>Start with your goal, the work you already have and your preferred timeline. We’ll clarify the deliverables, responsibilities and scope before work begins.</p>
            <Link className="sv-text-link" href="/#about">Meet the agency <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="sv-wrap sv-section">
        <div className="sv-contact-panel">
          <div><span className="sv-eyebrow">LET’S CONNECT THE DOTS</span><h2>What are you<br /><span>working on?</span></h2><p>A store improvement, a batch of videos or a new product idea: a short brief is enough to begin the conversation.</p></div>
          <Link href="/#contact" className="sv-button">Start your project <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
