import logoSrc from "@/assets/flow-theory-logo.png";

// Posts whose CMS cover is generic "AI" stock art. They get a plain branded cover instead,
// with a one-line, problem-first headline. Real photos and client logos are kept as-is.
const PLAIN_COVERS: Record<string, string> = {
  "2f0ddff0-aeb5-41ee-9624-279a4c53ea1e": "Decisions that wait for the monthly meeting",
  "e88911cc-186e-4c60-8a74-5fc03ab2da0e": "Is your company ready? Ask the people doing the work.",
  "79905229-2f2d-4672-82bc-7fa5523be8bd": "A translator for a language no tool supports",
  "1bddc6a7-172a-41b3-bb4a-eef196512d53": "Ten tools that don't talk to each other",
  "708affad-1720-4613-b609-9b58cd663cef": "Smaller, faster teams are winning",
  "1914ed26-9a4c-49e9-87f2-233659a9f859": "Growing revenue without growing headcount",
};

type Props = {
  post: { id: string; title: string; cover_image_url: string | null };
  variant?: "card" | "hero";
};

export const BlogCover = ({ post, variant = "card" }: Props) => {
  const plain = PLAIN_COVERS[post.id];
  const wrap = variant === "hero" ? "aspect-video rounded-lg overflow-hidden mb-5 sm:mb-8" : "aspect-video overflow-hidden";

  if (plain) {
    return (
      <div className={`${wrap} relative bg-[#0a0f14] text-white`}>
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, hsl(195 100% 50% / 0.12) 1px, transparent 1px), linear-gradient(to bottom, hsl(195 100% 50% / 0.12) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <svg className="absolute inset-x-0 bottom-0 w-full h-1/2 opacity-70" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M0 ${60 + i * 12} C 100 ${40 + i * 12}, 200 ${80 + i * 12}, 400 ${50 + i * 12}`} fill="none" stroke="hsl(195 100% 50%)" strokeOpacity={0.35 + i * 0.2} strokeWidth="1" />
          ))}
        </svg>
        <div className="relative h-full flex flex-col justify-between p-5 sm:p-7">
          <img src={logoSrc} alt="" className={variant === "hero" ? "h-12 w-12" : "h-8 w-8"} />
          <p className={`font-serif leading-tight ${variant === "hero" ? "text-3xl sm:text-5xl max-w-2xl" : "text-xl sm:text-2xl"}`}>{plain}</p>
        </div>
        <span className="sr-only">{post.title}</span>
      </div>
    );
  }

  if (!post.cover_image_url) return null;
  return (
    <div className={wrap}>
      <img
        src={post.cover_image_url}
        alt={post.title}
        loading={variant === "hero" ? "eager" : "lazy"}
        className={`w-full h-full object-cover ${variant === "card" ? "group-hover:scale-105 transition-transform duration-300" : ""}`}
      />
    </div>
  );
};

export default BlogCover;
