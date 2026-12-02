export type ServiceSlug =
  | "video-editing"
  | "custom-software-development"
  | "shopify-development"
  | "web-development"
  | "digital-marketing"
  | "social-media-management";

type ServiceStep = { title: string; text: string };

export type Service = {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  summary: string;
  introduction: string;
  audience: string;
  deliverables: ServiceStep[];
  process: ServiceStep[];
  preparation: string[];
  scope: string;
  faqs: { question: string; answer: string }[];
  projectNames: string[];
  relatedSlugs: ServiceSlug[];
  sampleRequest?: { title: string; text: string; href: string; label: string };
};

export const services: Service[] = [
  {
    slug: "shopify-development",
    title: "Shopify Development & Theme Customization",
    shortTitle: "Shopify development",
    category: "Stores & commerce",
    description:
      "Custom Shopify themes, Liquid development and storefront improvements from Weblynx Hive. Build a clearer shopping experience with a remote development partner.",
    summary:
      "Custom Liquid, reusable sections and considered storefront improvements for brands that sell online.",
    introduction:
      "Your store should make it easy to understand the product, explore the collection and take the next step. We build and refine Shopify storefronts around that journey, from custom theme work to focused improvements on an existing store.",
    audience:
      "A good fit for product brands launching a store, improving a theme or working through a specific storefront problem.",
    deliverables: [
      { title: "Theme & section development", text: "Custom Liquid and Shopify OS 2.0 sections that support your brand and make everyday content updates manageable." },
      { title: "Product & collection layouts", text: "Clear product information, collection navigation and reusable layouts that help customers compare and choose." },
      { title: "Storefront improvements", text: "Focused work on responsive layouts, cart interactions, navigation, newsletter forms and theme cleanup." },
      { title: "Practical handover", text: "An explanation of what changed, which settings you can edit and what to check before publishing." },
    ],
    process: [
      { title: "Review the store", text: "Share your store, reference sites and the friction you want to fix. We identify whether the work belongs in the theme, an app or the wider platform." },
      { title: "Build the agreed changes", text: "We work through the approved layouts and functionality, keeping the store owner involved in design and content decisions." },
      { title: "Review the shopping journey", text: "We check the agreed changes across screen sizes and walk through browsing and cart behavior before the handover." },
    ],
    preparation: [
      "Your store URL and the theme you currently use.",
      "Product information, brand assets and reference stores.",
      "The pages or shopping steps you want to improve.",
      "Your priorities, preferred launch date and required integrations.",
    ],
    scope:
      "The proposal distinguishes theme work from app setup, catalog work and ongoing store management. Shopify subscriptions, paid themes, apps and any platform limitations are considered before the scope is agreed.",
    faqs: [
      { question: "Can you improve my existing Shopify theme?", answer: "Yes. A focused improvement can be the right starting point. Send the affected page and explain the expected behavior so we can assess the change before proposing a rebuild." },
      { question: "Will I be able to update the content?", answer: "Editable sections and the handover are planned around what you need to manage. We identify which content belongs in the theme editor and which changes require development." },
    ],
    projectNames: ["Karma Kreations by Nitu", "Zeina Atelier"],
    relatedSlugs: ["web-development", "digital-marketing", "video-editing"],
  },
  {
    slug: "video-editing",
    title: "Video Editing & Clipping Services",
    shortTitle: "Video editing",
    category: "Video & content",
    description:
      "Video editing for YouTube, podcasts, reels and brand content. Weblynx Hive turns supplied footage into clear stories and platform-ready clips.",
    summary:
      "Turn raw footage, long recordings and brand stories into deliberate edits and useful short-form clips.",
    introduction:
      "A good edit gives the viewer a reason to keep watching. We shape supplied footage into a clear story, with pacing, captions and supporting visuals that suit your content. Bring a single recording or an ongoing publishing plan.",
    audience:
      "For creators, podcast hosts and brands that need reliable editing support for long-form videos, short-form clips or campaign content.",
    deliverables: [
      { title: "Long-form video editing", text: "Structured edits for YouTube, interviews and podcasts, with attention to the opening, flow and unnecessary repetition." },
      { title: "Clips & reels", text: "Selections from longer recordings, reshaped into self-contained short videos for the platforms you publish on." },
      { title: "Captions & visual polish", text: "Readable captions, titles and supporting motion elements agreed around your brand and the needs of the edit." },
      { title: "Platform-ready versions", text: "Final exports in the agreed aspect ratios and formats, with a clear naming and delivery structure." },
    ],
    process: [
      { title: "Find the direction", text: "We review your footage, audience and references. Together we define the intended message, pace, duration and number of deliverables." },
      { title: "Shape the first cut", text: "The initial edit establishes the story and visual approach. Feedback is most useful when it includes timestamps and explains what should change." },
      { title: "Refine & deliver", text: "We apply the agreed revisions and check captions, framing and exports before handing over the final files." },
    ],
    preparation: [
      "Raw footage or recordings and any separate audio.",
      "Your audience, target platforms and preferred video length.",
      "Brand assets, example edits and important moments to keep.",
      "Your deadline and the number of final videos or clips.",
    ],
    scope:
      "We agree footage length, clip count, caption style, revision rounds and export versions before editing. Filming, script development, third-party licences and publishing are separate items to clarify in the brief.",
    faqs: [
      { question: "Can one recording become several short videos?", answer: "Yes, where the material contains useful standalone moments. We agree the clip count after reviewing the recording and the amount of context each clip needs." },
      { question: "Can I request samples for my type of content?", answer: "Yes. Tell us your niche, platform and preferred editing style. We can share relevant examples so the creative direction is clear before work begins." },
    ],
    projectNames: [],
    sampleRequest: {
      title: "See edits that fit your brief.",
      text: "Tell us what you create and the style you have in mind. Request relevant video samples before deciding on the direction.",
      href: "mailto:contact.weblynx.hive@gmail.com?subject=Video%20editing%20samples%20request",
      label: "Request video samples",
    },
    relatedSlugs: ["social-media-management", "digital-marketing", "shopify-development"],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software & SaaS Development",
    shortTitle: "Custom software",
    category: "Software & systems",
    description:
      "Custom software, SaaS platforms, CRMs and dashboards from Weblynx Hive. Turn business workflows into a focused product with a remote development partner.",
    summary:
      "Build software around your workflow, from a focused internal tool to a connected SaaS platform.",
    introduction:
      "Spreadsheets and disconnected tools can make a growing workflow harder to manage. We help turn the actual steps of your business into usable software: clear screens, connected data and features shaped around the people who will use them.",
    audience:
      "For founders and businesses that need a custom dashboard, CRM, internal tool or SaaS product rather than another disconnected workaround.",
    deliverables: [
      { title: "Workflows & product scope", text: "A defined first release covering the users, tasks, information and permissions that matter most." },
      { title: "Application interfaces", text: "Responsive screens and dashboards that help users complete their tasks and understand the state of their work." },
      { title: "Connected data & integrations", text: "Backend workflows, database structures and agreed API connections that support the product's core behavior." },
      { title: "Review & handover", text: "A walkthrough of the delivered workflows, deployment requirements and the responsibilities for future operation." },
    ],
    process: [
      { title: "Map the real workflow", text: "We start with who does what, what information they need and where the current process breaks down. This becomes the basis of the product scope." },
      { title: "Build in reviewable stages", text: "The first useful workflows come before a long feature list. You review working progress so feedback can shape the next stage." },
      { title: "Check the agreed behavior", text: "We review the defined user journeys, permissions and integration behavior, then prepare the release and handover around the agreed acceptance criteria." },
    ],
    preparation: [
      "A description of the process and the people using it.",
      "Sample data without unnecessary personal or sensitive information.",
      "Existing tools, required integrations and access constraints.",
      "The smallest useful launch and your preferred timeline.",
    ],
    scope:
      "We distinguish launch requirements from later features. Hosting, third-party services, data migration, maintenance and any specialist security or compliance requirements need to be explicitly covered in the proposal.",
    faqs: [
      { question: "Can we start with a smaller first version?", answer: "Yes. A focused first release can cover the most important workflow before adding more roles, integrations or reporting. We define what must work at launch and what can follow." },
      { question: "Can the software connect to our existing tools?", answer: "We assess the required systems, their available APIs and your access permissions first. An integration is included in the scope only after its requirements and constraints are understood." },
    ],
    projectNames: ["Real Estate Operations", "Event Management System"],
    relatedSlugs: ["web-development", "shopify-development"],
  },
  {
    slug: "web-development",
    title: "Website Design & Development",
    shortTitle: "Website development",
    category: "Websites & experiences",
    description:
      "Responsive websites and landing pages in WordPress, Webflow and Framer. Weblynx Hive builds clear digital experiences for businesses and growing brands.",
    summary:
      "A clear, responsive website that presents your business well and helps visitors take the next step.",
    introduction:
      "Your website needs to explain what you do, make the right information easy to find and give visitors a useful next step. We build responsive business websites and landing pages with structure, content and everyday editing needs in mind.",
    audience:
      "For businesses, agencies and founders launching a website, refreshing an existing one or creating a focused landing page.",
    deliverables: [
      { title: "Site structure & layouts", text: "A practical page plan and visual direction shaped around your audience, content and primary calls to action." },
      { title: "Responsive development", text: "Implementation in WordPress, Webflow or Framer, selected around the project and the way you want to manage content." },
      { title: "Content & CMS setup", text: "Reusable page structures and agreed content collections for items such as services, projects or articles." },
      { title: "Launch essentials", text: "Review of navigation, responsive layouts, agreed forms and page metadata, followed by a practical handover." },
    ],
    process: [
      { title: "Define the visitor journey", text: "We identify the questions your visitors need answered and the action each page should support. Existing content helps establish the starting point." },
      { title: "Design & develop", text: "Layouts become responsive pages, with reusable elements where appropriate. Content and visual decisions are reviewed before the final polish." },
      { title: "Prepare for publishing", text: "We check the agreed pages and interactions, connect the required launch settings and explain how the site should be maintained." },
    ],
    preparation: [
      "Your business goals, audience and required pages.",
      "Existing website access and your preferred editing platform.",
      "Brand assets, approved text and images you can use.",
      "Any forms, integrations and launch requirements.",
    ],
    scope:
      "We agree who supplies copy, photography and other assets before development. Hosting, platform subscriptions, paid extensions and ongoing updates are distinct from the initial build. Search visibility needs continued work beyond launch.",
    faqs: [
      { question: "Which website platform should I choose?", answer: "That depends on what the site needs to do and who will maintain it. We consider your content workflow, integrations and budget before suggesting WordPress, Webflow, Framer or a custom approach." },
      { question: "Can you work on just a landing page?", answer: "Yes. A single campaign or service page can be scoped separately. We still define the audience, message and conversion path so the page has a clear purpose." },
    ],
    projectNames: ["Agile by Design", "RIGROCK L.L.C."],
    relatedSlugs: ["shopify-development", "custom-software-development", "digital-marketing"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing Services",
    shortTitle: "Digital marketing",
    category: "Strategy & growth",
    description:
      "Campaign strategy, ad creatives, content planning and performance reporting from Weblynx Hive. Give your digital marketing a clear direction and next steps.",
    summary:
      "Connect your offer, audience and creative work through a focused campaign and measurement plan.",
    introduction:
      "More activity is not always a better marketing plan. We start with what you sell, who needs it and what you want them to do next. From there, we shape the campaign direction, creative requirements and a useful way to review progress.",
    audience:
      "For businesses and brands that need a campaign plan, stronger ad creatives or a clearer connection between content and business goals.",
    deliverables: [
      { title: "Campaign direction", text: "An agreed audience, offer, message and channel plan that gives the work a clear purpose." },
      { title: "Creative planning", text: "Ad concepts, creative briefs and content requirements aligned with the campaign and the available assets." },
      { title: "Content coordination", text: "A plan for the supporting landing pages, visuals or video needed to explain the offer consistently." },
      { title: "Performance reporting", text: "A review of the agreed measures, what the available data suggests and which changes should be tested next." },
    ],
    process: [
      { title: "Understand the starting point", text: "We review your offer, audience and existing marketing. Available account data helps separate assumptions from evidence and define the first priority." },
      { title: "Plan & prepare", text: "Messaging and creative are developed around the agreed goal. Required landing pages, approvals and tracking responsibilities are identified before launch." },
      { title: "Review & adjust", text: "We compare performance with the agreed goal and review the next changes. Budget, creative and the destination experience are considered together." },
    ],
    preparation: [
      "Your offer, target customers and geographic markets.",
      "Current marketing channels and any usable performance reports.",
      "Brand assets, landing pages and approved product claims.",
      "Your campaign goal, timeline and available media budget.",
    ],
    scope:
      "The proposal specifies whether the work covers strategy, creative production, account execution or a combination. Media spend, paid tools and additional production have their own agreed budgets. Revenue and advertising outcomes are not guaranteed.",
    faqs: [
      { question: "Can we focus on one campaign first?", answer: "Yes. One clear offer and a defined audience provide a useful starting point. We can scope the campaign before considering a wider mix of channels or ongoing support." },
      { question: "How will progress be measured?", answer: "We agree the measures before work begins. Depending on the goal and available tracking, that can include enquiries, qualified leads or sales rather than relying only on impressions and clicks." },
    ],
    projectNames: [],
    relatedSlugs: ["video-editing", "web-development", "social-media-management"],
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    shortTitle: "Social media management",
    category: "Social & community",
    description:
      "Content calendars, publishing and community management from Weblynx Hive. Build a more consistent social presence with an agreed plan and approval workflow.",
    summary:
      "Give your social channels a consistent plan, a manageable publishing rhythm and a clear voice.",
    introduction:
      "A consistent social presence depends on what happens before a post goes live. We help organize your content themes, calendar, approvals and publishing so your channels reflect the business and the audience you want to reach.",
    audience:
      "For brands, businesses and creators who need help planning, publishing and managing their social presence on an ongoing basis.",
    deliverables: [
      { title: "Content themes & calendar", text: "A practical publishing plan that connects your offers, audience questions and brand story to useful recurring themes." },
      { title: "Account & publishing workflow", text: "An agreed process for account access, asset collection, scheduling, approvals and publication." },
      { title: "Community management", text: "Defined handling for comments and messages, including what can be answered and what needs your team's input." },
      { title: "Content review", text: "A review of the available channel data and audience response to guide the next round of content." },
    ],
    process: [
      { title: "Set the voice & priorities", text: "We review the current channels, your audience and the subjects your business can speak about credibly. These guide the content themes." },
      { title: "Build an approval rhythm", text: "Content is organized in a calendar with clear responsibility for assets and feedback. Posting volume and review deadlines are agreed upfront." },
      { title: "Publish & learn", text: "Approved content is published within the agreed scope. Questions, useful responses and performance patterns feed into the next planning cycle." },
    ],
    preparation: [
      "The social profiles you want managed and their current goals.",
      "Brand voice, visual assets and examples of suitable content.",
      "Product updates, offers and important business dates.",
      "Your approval contact and rules for customer enquiries.",
    ],
    scope:
      "We define the platforms, posting volume, community coverage and review schedule in the proposal. Paid advertising, video production and customer support outside the agreed coverage should be scoped separately. Follower growth is not promised.",
    faqs: [
      { question: "Can I approve content before it is published?", answer: "Yes. We agree an approval workflow and feedback deadlines at the start, so your team knows what is planned and which decisions need their input." },
      { question: "Does social management include video editing?", answer: "Video editing is available as a separate service and can be included in a combined scope. The number of edits, source footage and required formats need to be agreed alongside the publishing plan." },
    ],
    projectNames: [],
    relatedSlugs: ["video-editing", "digital-marketing", "shopify-development"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function servicePath(slug: string): string {
  return `/services/${slug}/`;
}
