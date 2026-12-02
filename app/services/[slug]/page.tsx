import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { absoluteUrl, buildPageMetadata, SITE_NAME } from "../../../lib/seo";
import { projects } from "../../projects";
import { getServiceBySlug, services, servicePath, type Service } from "../../services-data";

type ServicePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  return buildPageMetadata({ title: service.title, description: service.description, path: servicePath(service.slug) });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const selectedProjects = service.projectNames
    .map((name) => projects.find((project) => project.name === name && project.category !== "Design Concepts"))
    .filter((project) => project !== undefined);
  const relatedServices = service.relatedSlugs
    .map(getServiceBySlug)
    .filter((related): related is Service => related !== undefined);
  const pageUrl = absoluteUrl(servicePath(service.slug));
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: service.title,
        serviceType: service.shortTitle,
        description: service.description,
        url: pageUrl,
        areaServed: "Worldwide",
        provider: {
          "@type": "Organization",
          "@id": absoluteUrl("/#organization"),
          name: SITE_NAME,
          url: absoluteUrl("/"),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services/") },
          { "@type": "ListItem", position: 3, name: service.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className="sv-hero">
        <div className="sv-wrap">
          <nav className="sv-breadcrumb" aria-label="Breadcrumb">
            <ol><li><Link href="/">Home</Link></li><li><Link href="/services/">Services</Link></li><li aria-current="page">{service.shortTitle}</li></ol>
          </nav>
          <div className="sv-detail-hero-grid">
            <div>
              <span className="sv-eyebrow">{service.category}</span>
              <h1>{service.title}<span className="sv-title-dot">.</span></h1>
              <p className="sv-lead">{service.introduction}</p>
              <Link className="sv-button" href="/#contact">Discuss your project <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
            <aside className="sv-fit-card" aria-label="Who this service is for">
              <span className="sv-eyebrow">A GOOD FIT FOR</span>
              <p>{service.audience}</p>
              <span className="sv-fit-note"><span aria-hidden="true" /> Remote collaboration, worldwide</span>
            </aside>
          </div>
        </div>
      </section>

      <div className="sv-wrap sv-section sv-content-grid">
        <div className="sv-primary-content">
          <section className="sv-detail-section" aria-labelledby="deliverables-heading">
            <span className="sv-eyebrow">WHAT WE CAN HELP WITH</span>
            <h2 id="deliverables-heading">A scope built<br /><span>around your needs.</span></h2>
            <div className="sv-deliverables">
              {service.deliverables.map((item) => <article className="sv-deliverable" key={item.title}><Check size={19} aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></article>)}
            </div>
          </section>

          <section className="sv-detail-section" aria-labelledby="process-heading">
            <span className="sv-eyebrow">HOW THE WORK HAPPENS</span>
            <h2 id="process-heading">Clear stages.<br /><span>Useful feedback.</span></h2>
            <ol className="sv-process">
              {service.process.map((step, index) => <li key={step.title}><span className="sv-step-number" aria-hidden="true">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}
            </ol>
          </section>

          <section className="sv-detail-section sv-faq" aria-labelledby="questions-heading">
            <span className="sv-eyebrow">BEFORE WE BEGIN</span>
            <h2 id="questions-heading">A few useful answers.</h2>
            {service.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<Plus size={19} aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}
          </section>
        </div>

        <aside className="sv-brief-column" aria-label="Preparing your project brief">
          <div className="sv-brief-card">
            <span className="sv-eyebrow">A USEFUL FIRST MESSAGE</span>
            <h2>What to bring.</h2>
            <ul>{service.preparation.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="sv-scope-note"><h3>Scope to agree</h3><p>{service.scope}</p></div>
            <div className="sv-collaboration-note"><h3>Working together, remotely</h3><p>We’re based in Pakistan and collaborate with clients worldwide. Communication and review schedules are agreed around your time zone.</p></div>
            <Link href="/#contact" className="sv-button">Share your brief <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </aside>
      </div>

      {selectedProjects.length > 0 && (
        <section className="sv-evidence-section">
          <div className="sv-wrap sv-section">
            <div className="sv-section-heading"><div><span className="sv-eyebrow">FROM THE PORTFOLIO</span><h2>See the work.</h2></div><Link href="/#work" className="sv-text-link">Explore the full portfolio <ArrowRight size={17} aria-hidden="true" /></Link></div>
            <div className="sv-projects-grid">
              {selectedProjects.map((project) => <article className="sv-project-card" key={project.name}>
                {project.image && <div className="sv-project-image"><Image src={project.image} alt={`${project.name} website or application screenshot`} width={1200} height={750} sizes="(max-width: 700px) 100vw, 50vw" /></div>}
                <div className="sv-project-body"><span className="sv-card-category">{project.category === "Full stack" ? "Software & SaaS" : project.category}</span><h3>{project.name}</h3><p>{project.description}</p><ul className="sv-card-tags" aria-label="Project technologies">{project.stack.slice(0, 3).map((technology) => <li key={technology}>{technology}</li>)}</ul>{project.live ? <a href={project.live} className="sv-text-link" target="_blank" rel="noreferrer">Visit website <ArrowUpRight size={16} aria-hidden="true" /></a> : <Link href="/#work" className="sv-text-link">Explore the portfolio <ArrowRight size={16} aria-hidden="true" /></Link>}</div>
              </article>)}
            </div>
          </div>
        </section>
      )}

      {service.sampleRequest && (
        <section className="sv-wrap sv-sample-section">
          <div className="sv-sample-panel"><div><span className="sv-eyebrow">FIND YOUR CREATIVE DIRECTION</span><h2>{service.sampleRequest.title}</h2><p>{service.sampleRequest.text}</p></div><a href={service.sampleRequest.href} className="sv-button sv-button-outline">{service.sampleRequest.label}<ArrowUpRight size={18} aria-hidden="true" /></a></div>
        </section>
      )}

      <section className="sv-wrap sv-section" aria-labelledby="related-heading">
        <div className="sv-section-heading"><div><span className="sv-eyebrow">WHEN YOUR PROJECT CONNECTS</span><h2 id="related-heading">Related services.</h2></div></div>
        <div className="sv-related-grid">{relatedServices.map((related) => <Link href={servicePath(related.slug)} className="sv-related-card" key={related.slug}><span className="sv-card-category">{related.category}</span><h3>{related.shortTitle}</h3><p>{related.summary}</p><ArrowUpRight size={20} aria-hidden="true" /></Link>)}</div>
      </section>

      <section className="sv-wrap sv-closing-section">
        <div className="sv-contact-panel"><div><span className="sv-eyebrow">LET’S MAKE A START</span><h2>Tell us what<br /><span>you have in mind.</span></h2><p>Share your goal, a little context and your preferred timeline. We’ll work through the scope together.</p></div><Link href="/#contact" className="sv-button">Start the conversation <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      </section>
    </>
  );
}
