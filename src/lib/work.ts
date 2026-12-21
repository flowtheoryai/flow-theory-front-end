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

// Published client case studies (blog posts). Covers are the real images from each post.
export const CASE_STUDIES = [
  {
    key: "apt",
    href: "/blog/saving-120k-and-55-hours-a-week-how-apt-locator-automated-the-future-of-apartment-finding",
    cover: "https://taetntekartazcxgrawh.supabase.co/storage/v1/object/public/post-images/2ed60c7f-2cd4-46d0-aabe-badcafba16c8/cover-1775006212944.jpg",
  },
  {
    key: "een",
    href: "/blog/rebuilding-the-engine-how-empower-estates-network-scaled-their-wholesaling-operations",
    cover: "https://taetntekartazcxgrawh.supabase.co/storage/v1/object/public/post-images/2ed60c7f-2cd4-46d0-aabe-badcafba16c8/cover-1775005848875.jpg",
  },
  {
    key: "elite",
    href: "/blog/we-gave-a-car-rental-company-in-niger-an-intelligence-layer-heres-what-happened",
    cover: "https://taetntekartazcxgrawh.supabase.co/storage/v1/object/public/post-images/11a6885c-0711-4bf8-aabf-ed41322b2bbf/cover-1780637261254.jpg",
  },
] as const;
