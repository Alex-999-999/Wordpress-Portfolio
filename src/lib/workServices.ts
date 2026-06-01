import scabrasivePreview from "@/assets/Works/scabrasive/preview.png";
import ibannbooPreview from "@/assets/Works/ibannboo/preview.png";
import skoutdoorzPreview from "@/assets/Works/skoutdoorz/preview.png";
import muradrealtyPreview from "@/assets/Works/muradrealty/preview.png";
import huanballPreview from "@/assets/Works/huanball/preview.png";
import ptfemachineryPreview from "@/assets/Works/ptfemachinery/preview.png";
import gxsbdPreview from "@/assets/Works/gxsbd/preview.png";

/** Native aspect ratio of desktop project previews (wallefpv preview.png). */
export const DESKTOP_PREVIEW_ASPECT = "1672 / 941";

export interface WorkService {
  number: string;
  slug: string;
  title: string;
  /** Short copy for the work listing grid. */
  description: string;
  /** Long-form copy for the project detail page only. Falls back to `description`. */
  pageDescription?: string;
  image: string;
  /** CSS aspect-ratio value; defaults to desktop preview ratio. */
  imageAspect?: string;
  /** External URL for the project page “Check out my work” link. */
  ctaUrl?: string;
}

/** "Murad Realty Luxury Los Angeles Real Estate Website" → slug */
export function workProjectSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function service(
  entry: Omit<WorkService, "slug"> & { slug?: string },
): WorkService {
  return {
    ...entry,
    slug: entry.slug ?? workProjectSlug(entry.title),
  };
}

export const WORK_SERVICES: WorkService[] = [
  service({
    number: "01",
    title: "SK Outdoorz Professional Wetsuits & Drysuits Manufacturer Website",
    description:
      "A professional manufacturer website for SK Outdoorz, a China-based wetsuits and drysuits producer with 15+ years of OEM and ODM experience. The site showcases surfing, diving, triathlon, and spearfishing wetsuits, drysuits, and neoprene accessories, while highlighting factory credentials, product craftsmanship, and B2B partnership opportunities for global brands.",
    pageDescription: `SK Outdoorz was a website project I worked on for a professional wetsuits and drysuits manufacturer based in Dongguan, China. The main goal was to create a clear, trustworthy online presence that could present the company's manufacturing expertise, product range, and OEM & ODM services to international buyers looking for reliable neoprene products.

My work focused on building a responsive layout that organizes the brand's wide product catalog, including surfing wetsuits, diving wetsuits for freediving and scuba, triathlon wetsuits, spearfishing wetsuits, drysuits, and neoprene accessories such as boots, gloves, socks, hoods, and rash guards. Since the audience includes both product explorers and business partners, I paid close attention to homepage structure, category navigation, featured product sections, and clear calls to action such as Read More, Contact Us, and View Products.

I also worked on shaping the site around SK Outdoorz's credibility as a long-established manufacturer. The website needed to communicate more than product listings — it had to highlight 15+ years of industry experience, factory scale, international quality certifications, customer testimonials, news and events, and FAQ content covering OEM/ODM services, sample orders, design customization, and worldwide shipping. I structured sections for featured wetsuit collections, craftsmanship storytelling, company statistics, and partner inquiry paths so visitors could quickly understand the brand's capabilities and reach out with confidence.

This project gave me strong experience in creating a professional manufacturer website for an outdoor and watersports product brand. It helped me combine responsive web development, B2B-focused content organization, product category presentation, trust-building layout, and inquiry-driven user flow into one polished online experience.`,
    image: skoutdoorzPreview,
    imageAspect: DESKTOP_PREVIEW_ASPECT,
    ctaUrl: "https://www.skoutdoorz.com.cn/",
  }),
  service({
    number: "02",
    title: "Murad Realty Luxury Los Angeles Real Estate Website",
    description:
      "A sophisticated real estate website for Murad Realty, a boutique Los Angeles firm led by Marisol Murad. The site showcases luxury property listings, neighborhood guides, buyer and seller services, team profiles, client testimonials, and lead capture tools — all designed to reflect a premium, client-focused brand built on service, loyalty, and local market expertise.",
    pageDescription: `Murad Realty was a website project I worked on for a boutique real estate firm serving clients across Los Angeles. The main goal was to create an elegant, trustworthy online presence that could present Marisol Murad's luxury real estate services, featured properties, and personalized approach while making it easy for buyers, sellers, and investors to explore listings and get in touch.

My work focused on building a responsive layout that organizes the firm's core offerings, including buyer representation, seller representation, luxury home sales, investment property guidance, market analysis, relocation services, property management, pricing strategy, short sales, and foreclosure support. Since real estate clients often compare listings, neighborhoods, and agent credibility before reaching out, I paid close attention to featured property sections, property detail presentation, neighborhood guides, service blocks, and clear calls to action such as Contact Us, Home Valuation, and Start Your Real Estate Journey.

I also worked on shaping the site around Murad Realty's premium brand identity. The website needed to feel more than a basic listings page — it had to highlight Marisol Murad's background in luxury hospitality, the team's expertise, sold and featured properties in areas such as Beverly Hills, Santa Monica, and West Hollywood, client testimonials, press and media coverage, and newsletter signup for off-market listings. I structured homepage sections, team profiles, neighborhood browsing, comparison tools, and contact forms so visitors could quickly understand the firm's value and connect with confidence.

This project gave me strong experience in creating a professional real estate website for a luxury market brand. It helped me combine responsive web development, property-focused content organization, lead-generation layout, trust-building design, and inquiry-driven user flow into one polished online experience.`,
    image: muradrealtyPreview,
    imageAspect: DESKTOP_PREVIEW_ASPECT,
    ctaUrl: "https://muradrealty.com",
  }),
  service({
    number: "03",
    title: "Henan Sicheng Industrial Abrasives Supplier Website",
    description:
      "A professional B2B website for Henan Sicheng, a China-based abrasives manufacturer established in 2009. The site presents white and brown fused alumina, silicon carbide, chromite sand, tabular alumina, and related industrial products, while highlighting 14+ years of production experience, quality certifications, application industries, and quote inquiry tools for global buyers.",
    pageDescription: `Henan Sicheng was a website project I worked on for an industrial abrasives manufacturer and supplier in China. The main goal was to create a clear, credible online presence that could present the company's corundum and silicon carbide product range, manufacturing strengths, and export capabilities to international customers looking for reliable abrasive materials.

My work focused on building a responsive layout that organizes the brand's product catalog, including white fused alumina, brown fused alumina, green and black silicon carbide, chromite sand, tabular alumina, precipitated silica, pink fused alumina, and zirconia fused alumina. Since the audience is primarily industrial buyers and trading partners, I paid close attention to product category navigation, application sections for refractory materials, coated abrasives, sandblasting, bonded abrasives, polishing, and precision casting, plus clear calls to action such as Our Products, Contact Us, and Request a Quote.

I also worked on shaping the site around Henan Sicheng's reputation as a quality-focused manufacturer. The website needed to communicate more than a simple product list — it had to highlight 14+ years of industry experience, technical team strength, factory credentials, quality principles, delivery timelines, after-sales support, company news, downloadable resources, FAQ content, and factory visit invitations. I structured homepage sections for company statistics, sustainability messaging, why-choose-us benefits, application use cases, and inquiry forms so visitors could quickly understand the supplier's capabilities and reach out with confidence.

This project gave me strong experience in creating a professional industrial supplier website for a technical B2B product brand. It helped me combine responsive web development, product-focused content organization, trust-building layout, application-based storytelling, and inquiry-driven user flow into one polished online experience.`,
    image: scabrasivePreview,
    imageAspect: DESKTOP_PREVIEW_ASPECT,
    ctaUrl: "https://scabrasive.com.cn/",
  }),
  service({
    number: "04",
    title: "Ibannboo Reusable Makeup Remover Pads WordPress Website",
    description:
      "A WordPress website for Ibannboo, a wholesale manufacturer of reusable bamboo cotton makeup remover pads, bamboo toothbrushes, and eco-friendly products. The site highlights custom logo and packaging options, low MOQ wholesale services, material choices, sustainability messaging, and global B2B inquiry tools for buyers in 42+ countries.",
    pageDescription: `Ibannboo was a WordPress website project I worked on for a reusable makeup remover pads manufacturer serving wholesale and private-label clients worldwide. The main goal was to create a clear, trustworthy online presence that could present the brand's eco product range, customization services, and manufacturing quality while making it easy for international buyers to explore options and request quotes.

My work focused on building a responsive WordPress layout that organizes the brand's core offerings, including reusable makeup remover pads in bamboo cotton, organic cotton, hemp cotton, bamboo terry, bamboo velour, and bamboo charcoal materials, along with bamboo toothbrushes and other eco products. Since the audience includes Amazon sellers, beauty brands, and distributors, I paid close attention to product material sections, customization workflows for logo, edge color, and packaging, shop navigation, FAQ content, and clear calls to action such as Contact Us, View Products, and wholesale inquiry forms.

I also worked on shaping the site around Ibannboo's sustainability and manufacturing credibility. The website needed to communicate more than product listings — it had to highlight 10+ years of experience, durable stitching and quality inspection standards, GOTS certified organic cotton, plastic-free packaging options, worldwide shipping support, Amazon FBA services, sample policies, and educational content about reducing single-use makeup wipe waste. I structured homepage sections for material comparisons, custom branding options, customer trust messaging, featured products, blog content, and contact paths so visitors could quickly understand the supplier's value and reach out with confidence.

This project gave me strong experience in creating a WordPress website for an eco-friendly wholesale product brand. It helped me combine responsive theme development, B2B-focused content organization, product customization storytelling, trust-building layout, and inquiry-driven user flow into one polished online experience.`,
    image: ibannbooPreview,
    imageAspect: DESKTOP_PREVIEW_ASPECT,
    ctaUrl: "https://www.ibannboo.cn/",
  }),
  service({
    number: "05",
    title: "Huanball Power Transmission Belts WordPress Website",
    description:
      "A WordPress website for Huanball, an OEM supplier of rubber synchronous belts, PU timing belts, automotive timing belts, poly V-belts, and custom power transmission products. The site presents factory-direct wholesale services, ISO-standard quality assurance, industry applications, production capabilities, and inquiry tools for mechanical equipment buyers worldwide.",
    pageDescription: `Huanball was a WordPress website project I worked on for a manufacturer specializing in power transmission belts for precision mechanical equipment. The main goal was to create a clear, professional online presence that could present the company's belt product range, production capacity, and customization services while making it easy for industrial buyers to explore specifications and contact the factory directly.

My work focused on building a responsive WordPress layout that organizes the brand's main product categories, including rubber synchronous belts, double-sided belts, open synchronous belts, poly V-belts, automotive timing belts, and PU timing belts. Since the audience includes automotive, textile, food processing, printing, medical, and industrial machinery customers, I paid close attention to product showcase sections, application industry blocks, production process explanations, certification displays, customer review areas, and clear calls to action such as Learn More, See Our Services, and Contact Us.

I also worked on shaping the site around Huanball's manufacturing credibility. The website needed to communicate more than a basic product catalog — it had to highlight 15+ years of industry experience, large-scale annual production capacity, ISO-standard quality supervision, factory-direct pricing, customized processing support, video demonstrations, FAQ content, and pre-sales and after-sales service messaging. I structured homepage sections for company overview, why-choose-us benefits, main products, application use cases, production workflow, certification gallery, and contact information so visitors could quickly understand the supplier's strengths and reach out with confidence.

This project gave me strong experience in creating a WordPress website for an industrial manufacturing and wholesale product brand. It helped me combine responsive theme development, technical product presentation, B2B content organization, trust-building layout, and inquiry-driven user flow into one polished online experience.`,
    image: huanballPreview,
    imageAspect: DESKTOP_PREVIEW_ASPECT,
    ctaUrl: "https://huanball.cn/",
  }),
  service({
    number: "06",
    title: "Yuhuan Wanrun PTFE Machinery WordPress Website",
    description:
      "A WordPress website for Yuhuan Wanrun Machinery Co., Ltd, a China-based manufacturer of PTFE and Teflon production equipment. The site showcases grinders, mixers, molding machines, and loose machines, while highlighting 15 years of industry experience, technical support, customization options, certificates, and quote inquiry tools for global buyers.",
    pageDescription: `Yuhuan Wanrun Machinery was a WordPress website project I worked on for a PTFE machinery manufacturer based in Yuhuan City, Zhejiang, China. The main goal was to create a clear, professional online presence that could present the company's advanced machinery solutions, manufacturing strengths, and export capabilities while making it easy for industrial buyers to explore products and request quotes.

My work focused on building a responsive WordPress layout that organizes the brand's core product categories, including grinders, mixers, molding machines, and loose machines for PTFE production. Since the audience includes factory owners, production managers, and international trading partners, I paid close attention to product showcase sections, advantages blocks, why-choose-us messaging, certificate displays, contact forms, and clear calls to action such as Learn More, All Products, Contact Us, and Request a Quote.

I also worked on shaping the site around the company's engineering credibility. The website needed to communicate more than a simple equipment list — it had to highlight 15 years of PTFE machinery experience, a dedicated technical team, on-time delivery commitment, 24-hour service support, advanced technology positioning, customization options, reliability messaging, and WhatsApp inquiry integration. I structured homepage sections for company introduction, product overview, competitive advantages, machine benefits, certification gallery, and contact paths so visitors could quickly understand the supplier's value and reach out with confidence.

This project gave me strong experience in creating a WordPress website for an industrial machinery manufacturing brand. It helped me combine responsive theme development, technical product presentation, B2B content organization, trust-building layout, and inquiry-driven user flow into one polished online experience.`,
    image: ptfemachineryPreview,
    imageAspect: DESKTOP_PREVIEW_ASPECT,
    ctaUrl: "https://ptfemachinery.cn/",
  }),
  service({
    number: "07",
    title: "Jasmine Tea Canned Iced Tea WordPress Website",
    description:
      "A WordPress WooCommerce website for Jasmine Tea, a canned iced tea brand built around garden-grown flavor and craft tea quality. The store showcases signature black, hibiscus fusion, green, watermelon, oolong, and white peach varieties with product quick-view, cart checkout, account login, and trust-focused shopping features such as free shipping over $40 and secure payments.",
    pageDescription: `Jasmine Tea was a WordPress website project I worked on for a canned iced tea brand focused on fresh, garden-to-cup flavor and premium ready-to-drink products. The main goal was to create a clean, inviting online store that could present the brand's tea lineup clearly while making the shopping experience simple, mobile-friendly, and conversion-focused for everyday customers.

My work focused on building a responsive WordPress and WooCommerce layout that organizes the product catalog, including Signature Black, Hibiscus Fusion, Easy Green, Watermelon Black, Wildberry Oolong, and White Peach canned iced teas. Since beverage shoppers often compare flavors quickly before purchasing, I paid close attention to product card design, quick-view functionality, pricing display, add-to-cart flow, cart sidebar behavior, and smooth navigation between Home, Products, About, and Contact pages.

I also worked on shaping the site around Jasmine Tea's brand promise and ecommerce confidence. The website needed to feel more than a basic product grid — it had to highlight the "Fresh from Garden to Cup" message, garden-grown craftsmanship positioning, promotional offers for new customers, free delivery thresholds, return policy messaging, secure payment reassurance, newsletter signup, and customer account access. I structured homepage sections for hero storytelling, featured products, store benefits, account links, and subscription prompts so visitors could quickly understand the brand and complete purchases with confidence.

This project gave me strong experience in creating a WordPress WooCommerce website for a consumer beverage brand. It helped me combine responsive theme development, product-focused ecommerce design, flavor-based catalog organization, promotional messaging, and checkout-oriented user flow into one polished online store.`,
    image: gxsbdPreview,
    imageAspect: DESKTOP_PREVIEW_ASPECT,
    ctaUrl: "https://gxsbd.cn/",
  }),
];

export function getWorkServiceBySlug(slug: string): WorkService | undefined {
  return WORK_SERVICES.find((project) => project.slug === slug);
}
