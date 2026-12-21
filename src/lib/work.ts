import report from "@/assets/work/report-dark.webp";
import arv from "@/assets/work/arv-dark.webp";
import calc from "@/assets/work/calc-wholesale-dark.webp";
import tracker from "@/assets/work/tracker-dark.webp";
import market from "@/assets/work/market-browse-dark.webp";
import extension from "@/assets/work/extension-2x.webp";
import reports from "@/assets/work/reports-dark.webp";

// Real product screenshots of ARVYX, the platform Flow Theory AI built for Empower Estates Network.
export const ARVYX_SHOTS = { report, arv, calc, tracker, market, extension, reports };
export const ARVYX_URL = "https://arvyx.ai";

// Client case studies (interactive pages under /case-studies). Covers are the images from the original posts.
export const CASE_STUDIES = [
  {
    key: "apt",
    href: "/case-studies/apt-locator",
    cover: "https://taetntekartazcxgrawh.supabase.co/storage/v1/object/public/post-images/2ed60c7f-2cd4-46d0-aabe-badcafba16c8/cover-1775006212944.jpg",
  },
  {
    key: "een",
    href: "/case-studies/empower-estates-network",
    cover: "https://taetntekartazcxgrawh.supabase.co/storage/v1/object/public/post-images/2ed60c7f-2cd4-46d0-aabe-badcafba16c8/cover-1775005848875.jpg",
  },
  {
    key: "elite",
    href: "/case-studies/elite-auto-plus",
    cover: "https://taetntekartazcxgrawh.supabase.co/storage/v1/object/public/post-images/11a6885c-0711-4bf8-aabf-ed41322b2bbf/cover-1780637261254.jpg",
  },
] as const;

// The old blog posts for these case studies. They are hidden from the blog, and their URLs redirect
// to the case study pages (see vercel.json).
export const CASE_STUDY_POST_PAGES: Record<string, string> = {
  "69219a0c-d59b-449d-a342-7aa75e06316e": "/case-studies/apt-locator",
  "1dfcc5a9-37be-4f2b-8327-cbcbc932b828": "/case-studies/empower-estates-network",
  "f27e9cf9-a1ee-4512-8c6a-fc0619b481c0": "/case-studies/elite-auto-plus",
};
export const isCaseStudyPost = (id: string) => id in CASE_STUDY_POST_PAGES;
