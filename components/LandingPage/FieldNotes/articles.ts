export interface Article {
  id: number;
  slug: string;
  title: string;
  source: string;
  url: string;
  description: string;
  category: string;
  publishedDate: string;
  image?: string;
}

export const articles: Article[] = [
  {
    id: 6,
    slug: "more-referrals-fewer-admissions-and-what-your-crm-isn-t-telling-you",
    title: "More Referrals, Fewer Admissions and What Your CRM Isn't Telling You",
    source: "Brainz Magazine",
    url: "https://www.brainzmagazine.com/post/more-referrals-fewer-admissions-and-what-your-crm-isn-t-telling-you",
    description:
      "Learn why more referrals don't always mean more admissions. Explore where traditional CRMs fall short in healthcare, and why leaders need to see the full journey from referral to admission before trying to fix census.",
    category: "Healthcare Technology",
    publishedDate: "2026-12-24",
    image:
      "https://static.wixstatic.com/media/194202_b0e2b18ebe3846c6a951f7ad47a585c0~mv2.jpg/v1/fill/w_1024,h_679,al_c/194202_b0e2b18ebe3846c6a951f7ad47a585c0~mv2.jpg",
  },
  {
    id: 5,
    slug: "fax-isn-t-dead-it-s-just-bad",
    title: "Fax Isn't Dead, It's Just Bad",
    source: "Brainz Magazine",
    url: "https://www.brainzmagazine.com/post/fax-isn-t-dead-it-s-just-bad",
    description:
      "Discover why fax isn't dead, it's just bad in healthcare. Explore how modern, cloud-based faxing with smarter routing and automation can simplify workflows and improve efficiency across your organization.",
    category: "Healthcare Technology",
    publishedDate: "2026-10-29",
    image:
      "https://static.wixstatic.com/media/769e42_2ef055a762a643d5a0b2a59c3d4315fc~mv2.jpg/v1/fill/w_1024,h_679,al_c/769e42_2ef055a762a643d5a0b2a59c3d4315fc~mv2.jpg",
  },
  {
    id: 4,
    slug: "building-a-healthcare-brand-people-remember",
    title: "Building a Healthcare Brand People Remember",
    source: "Brainz Magazine",
    url: "https://www.brainzmagazine.com/post/building-a-healthcare-brand-people-remember",
    description:
      "Discover how to build a healthcare brand people remember. Learn why trust, consistency, and reputation drive growth long before occupancy, admissions, or referrals are ever discussed.",
    category: "Healthcare Branding",
    publishedDate: "2026-07-16",
    image: "/images/redesign/fieldnote.webp",
  },
  {
    id: 1,
    slug: "why-healthcare-referrals-break-before-they-begin",
    title: "Why Healthcare Referrals Break Before They Begin",
    source: "Brainz Magazine",
    url: "https://www.brainzmagazine.com/post/why-healthcare-referrals-break-before-they-begin",
    description:
      "Explore why healthcare referrals break down before they even begin—and how stronger communication, trust, and follow-through can keep patients moving through the care continuum.",
    category: "Healthcare Strategy",
    publishedDate: "2025-04-19",
    image:
      "https://static.wixstatic.com/media/769e42_9cfedbfedbb24a4dae287b40207dd759~mv2.jpg/v1/fill/w_740,h_491,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/769e42_9cfedbfedbb24a4dae287b40207dd759~mv2.jpg",
  },
  {
    id: 2,
    slug: "the-healthcare-referral-economy",
    title: "The Healthcare Referral Economy",
    source: "Brainz Magazine",
    url: "https://www.brainzmagazine.com/post/the-healthcare-referral-economy",
    description:
      "Understand how the healthcare referral economy drives patient flow, growth, and trust—and why strong relationships, digital presence, and accessibility matter more than traditional advertising.",
    category: "Healthcare Strategy",
    publishedDate: "2025-03-21",
    image:
      "https://static.wixstatic.com/media/194202_b89d5aef4dd84b7cb79522e57112bf84~mv2.jpg/v1/fill/w_1024,h_604,al_c/194202_b89d5aef4dd84b7cb79522e57112bf84~mv2.jpg",
  },
  {
    id: 3,
    slug: "confessions-of-a-nurse-marketer",
    title:
      "Confessions of a Nurse-Marketer – Interview with Rich Nollen, BSN, RN, Founder & CEO of Innovare HP",
    source: "Brainz Magazine",
    url: "https://www.brainzmagazine.com/post/confessions-of-a-nurse-marketer-interview-with-rich-nollen-bsn-rn-founder-ceo-of-innovare-hp",
    description:
      "Discover the powerful story behind Innovare HP and how nurse-turned-marketer Rich Nollen is redefining healthcare marketing as care delivery. Explore how strategy, storytelling, and human-centered connection transformed his near-failure into a mission-driven agency.",
    category: "Healthcare Marketing",
    publishedDate: "2025-03-14",
    image:
      "https://static.wixstatic.com/media/194202_c5303260c26447b08b417e3b132cbd26~mv2.jpg/v1/fill/w_1061,h_675,al_c/194202_c5303260c26447b08b417e3b132cbd26~mv2.jpg",
  },
];
