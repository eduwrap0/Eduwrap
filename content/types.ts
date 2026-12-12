export type CourseModule = { title: string; description: string; topics?: string; relatedLink?: { label: string; href: string } };
export type WhyChooseReason = { icon: string; title: string; text: string };
export type WhyChooseContent = { title: string; intro: string; reasons: WhyChooseReason[] };

export type Course = {
  slug: string;
  name: string;
  cardTitle: string;
  title: string;
  description: string;
  keywords: string[];
  heroText: string;
  overviewLead?: string;
  overview: string;
  image: string;
  logos: string[];
  modules: CourseModule[];
  whyChooseUs: WhyChooseContent;
  duration: string;
  outcome: string;
};
