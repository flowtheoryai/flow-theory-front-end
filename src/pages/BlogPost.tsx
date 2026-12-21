import { BlogCover } from "@/components/BlogCover";
import { useState, useMemo, useEffect } from "react";
import { useParams, Link, useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactDialog } from "@/components/ContactDialog";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { Twitter, Linkedin, Facebook, Clock } from "lucide-react";
import { generateHTML } from "@tiptap/html";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link_ from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import { TextStyle } from "@tiptap/extension-text-style";
import { extractIdFromSlug, generateSlug, isUuidLike } from "@/lib/slug";
import { calculateReadingTime, formatReadingTime } from "@/lib/readingTime";
import { SEO } from "@/components/SEO";
import LoadingState from "@/components/LoadingState";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArticleSchema, BreadcrumbSchema } from "@/components/StructuredData";
import { RelatedPosts } from "@/components/RelatedPosts";
import { useTranslation } from "react-i18next";
import { useTranslatedContent } from "@/hooks/useTranslatedContent";

// Author images mapping
import hakimImage from "@/assets/hakim.png";
import yassineImage from "@/assets/yassine.png";
import yunusImage from "@/assets/yunus.jpg";

const authorImages: Record<string, string> = {
  "Hakim Cisse": hakimImage,
  "Yassine Diallo": yassineImage,
  "Yassine Issoufou": yassineImage,
  "Yunus Kounkourou": yunusImage,
};

import { BLOG_API_BASE_URL as API_BASE_URL } from "@/lib/blogApi";
import { isCaseStudyPost, CASE_STUDY_POST_PAGES } from "@/lib/work";
const SITE_URL = "https://www.flowtheoryai.com";

interface BlogPostData {
  id: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string | null;
  published_at: string;
  content: object;
  author: {
    display_name: string | null;
    avatar_url: string | null;
  } | null;
}

const getAuthorInitials = (name: string | null) => {
  if (!name) return "A";
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
};

const getAuthorImage = (author: BlogPostData["author"]) => {
  if (!author?.display_name) return undefined;
  if (authorImages[author.display_name]) {
    return authorImages[author.display_name];
  }
  return author.avatar_url || undefined;
};

interface BlogListItem {
  id: string;
  title: string;
}

interface BlogListResponse {
  posts: BlogListItem[];
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
  const [contactOpen, setContactOpen] = useState(false);

  // Legacy URLs may embed a full UUID (e.g. /blog/<uuid>-my-title or /blog/<uuid>).
  // New URLs are slug-only (e.g. /blog/my-title). Try UUID first, fall back to slug lookup.
  const embeddedId = slug ? extractIdFromSlug(slug) : null;
  const isFullUuid = embeddedId ? isUuidLike(embeddedId) : false;

  const { data: postsData, isLoading: isLookupLoading } = useQuery({
    queryKey: ["blog-list-lookup"],
    queryFn: async () => {
      const response = await fetch(`${API_BASE_URL}?limit=200&offset=0`);
      if (!response.ok) throw new Error("Failed to fetch posts");
      return response.json() as Promise<BlogListResponse>;
    },
    enabled: !isFullUuid && !!slug,
  });

  const postId = useMemo(() => {
    if (isFullUuid) return embeddedId;
    if (!postsData?.posts || !slug) return null;

    // Match by generated slug (new clean URLs)
    const bySlug = postsData.posts.find((post) => generateSlug(post.title) === slug);
    if (bySlug) return bySlug.id;

    // Legacy short-id fallback (slugs starting with an 8+ char id prefix)
    if (embeddedId) {
      const byPrefix = postsData.posts.find((post) => post.id.startsWith(embeddedId));
      if (byPrefix) return byPrefix.id;
    }
    return null;
  }, [isFullUuid, embeddedId, slug, postsData]);

  const handleShare = (platform: "twitter" | "linkedin" | "facebook") => {
    const title = blog?.title || "";
    const encodedUrl = encodeURIComponent(
      typeof window !== "undefined" && blog
        ? `${window.location.origin}/blog/${generateSlug(blog.title)}`
        : ""
    );
    const encodedTitle = encodeURIComponent(title);

    const urls = {
      twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    };

    window.open(urls[platform], "_blank", "noopener,noreferrer,width=600,height=400");
  };

  // Case studies moved to their own pages: send any old link there.
  useEffect(() => {
    if (postId && CASE_STUDY_POST_PAGES[postId]) navigate(CASE_STUDY_POST_PAGES[postId], { replace: true });
  }, [postId, navigate]);

  const { data: blog, isLoading: isBlogLoading, error } = useQuery({
    queryKey: ["blog", postId],
    queryFn: async () => {
      const response = await fetch(`${API_BASE_URL}?id=${postId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch blog post");
      }
      return response.json() as Promise<BlogPostData>;
    },
    enabled: !!postId,
  });

  const htmlContent = useMemo(() => {
    if (!blog?.content) return "";
    try {
      return generateHTML(blog.content as Parameters<typeof generateHTML>[0], [
        StarterKit,
        Image,
        Link_.configure({ openOnClick: false }),
        TextAlign.configure({ types: ["heading", "paragraph"] }),
        Underline,
        TextStyle,
      ]);
    } catch (e) {
      console.error("Failed to generate HTML from TipTap content:", e);
      return "";
    }
  }, [blog?.content]);

  // On-the-fly translation of title, excerpt, and rendered HTML body.
  const { t } = useTranslation();
  const { translated, loading: translating, lang } = useTranslatedContent(
    blog
      ? [
          { key: "title", text: blog.title },
          { key: "excerpt", text: blog.excerpt || "" },
          { key: "body", text: htmlContent },
        ]
      : null,
  );

  useEffect(() => {
    if (!blog || !slug) return;

    const cleanPath = `/blog/${generateSlug(blog.title)}`;
    if (location.pathname !== cleanPath) {
      navigate(cleanPath, { replace: true });
    }
  }, [blog, slug, location.pathname, navigate]);

  // Generate breadcrumb data
  const breadcrumbItems = blog 
    ? [{ label: "Blog", href: "/blog" }, { label: blog.title }]
    : [{ label: "Blog", href: "/blog" }];
  
  const breadcrumbSchemaItems = blog
    ? [
        { name: "Home", url: SITE_URL },
        { name: "Blog", url: `${SITE_URL}/blog` },
        { name: blog.title, url: `${SITE_URL}/blog/${generateSlug(blog.title)}` },
      ]
    : [
        { name: "Home", url: SITE_URL },
        { name: "Blog", url: `${SITE_URL}/blog` },
      ];

  const isResolvingSlug = !!slug && !isFullUuid && (isLookupLoading || !postsData || !postId);

  if (isResolvingSlug || isBlogLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header onContactClick={() => setContactOpen(true)} />
        <main className="pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <LoadingState label="Loading" />
          </div>
        </main>
        <Footer onContactClick={() => {}} />
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-background">
        <SEO
          title="Blog Post Not Found"
          description="The blog post you're looking for doesn't exist."
          noIndex
        />
        <Header onContactClick={() => setContactOpen(true)} />
        <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
        <main className="pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
              Blog Post Not Found
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8">
              The blog post you're looking for doesn't exist.
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-primary hover:underline text-sm sm:text-base"
            >
              Back to Blog
            </Link>
          </div>
        </main>
        <Footer onContactClick={() => setContactOpen(true)} />
      </div>
    );
  }

  const canonicalPath = `/blog/${generateSlug(blog.title)}`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const authorName = blog.author?.display_name || "Flow Theory AI";
  const readingTime = calculateReadingTime(blog.content);

  const displayTitle = translated?.title ?? blog.title;
  const displayExcerpt = translated?.excerpt ?? blog.excerpt ?? "";
  const displayBody = translated?.body ?? htmlContent;

  // Custom SEO override for a specific post (SEO component appends " | Flow Theory AI")
  const isNewestBlog = blog.title === "How AI Changes Business Management: An Operations-First View";
  const metaTitle = isNewestBlog ? "How AI Changes Business Management" : blog.title;
  const metaDescription = isNewestBlog
    ? "AI doesn't just change strategy decks. It changes how teams manage work day to day. Here's the operations-first view of what actually shifts."
    : blog.excerpt || `Read ${blog.title} on the Flow Theory AI blog.`;

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={metaTitle}
        description={metaDescription}
        canonicalUrl={canonicalUrl}
        ogTitle={metaTitle}
        ogDescription={metaDescription}
        ogImage={blog.cover_image_url || undefined}
        ogType="article"
        article={{
          publishedTime: blog.published_at,
          author: authorName,
          section: "AI & Business",
        }}
      />
      <ArticleSchema
        title={metaTitle}
        description={metaDescription}
        url={canonicalUrl}
        imageUrl={blog.cover_image_url || undefined}
        publishedTime={blog.published_at}
        authorName={authorName}
      />
      <BreadcrumbSchema items={breadcrumbSchemaItems} />
      
      <Header onContactClick={() => setContactOpen(true)} />
      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />

      <main className="pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <article className="container mx-auto max-w-4xl">
          <Breadcrumbs items={breadcrumbItems} />

          <header>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
              {displayTitle}
            </h1>

            {lang !== "en" && (
              <p className="text-xs text-muted-foreground/70 italic mb-4">
                {translating ? t("blog.translating") : t("blog.machineTranslated")}
              </p>
            )}



            <BlogCover post={blog} variant="hero" />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
              <div className="flex items-center gap-3 sm:gap-4">
                <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
                  <AvatarImage
                    src={getAuthorImage(blog.author)}
                    alt={authorName}
                  />
                  <AvatarFallback className="text-sm sm:text-base">
                    {getAuthorInitials(blog.author?.display_name || null)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-sm sm:text-base text-foreground">{authorName}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1 sm:gap-2 flex-wrap">
                    <time dateTime={blog.published_at}>
                      {format(new Date(blog.published_at), "MMMM d, yyyy")}
                    </time>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      {formatReadingTime(readingTime)}
                    </span>
                  </p>
                </div>
              </div>
              
              <nav aria-label="Share this article" className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleShare("twitter")}
                  className="h-8 w-8 sm:h-9 sm:w-9"
                  aria-label="Share on Twitter"
                >
                  <Twitter className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleShare("linkedin")}
                  className="h-8 w-8 sm:h-9 sm:w-9"
                  aria-label="Share on LinkedIn"
                >
                  <Linkedin className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleShare("facebook")}
                  className="h-8 w-8 sm:h-9 sm:w-9"
                  aria-label="Share on Facebook"
                >
                  <Facebook className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Button>
              </nav>
            </div>
          </header>

          <section
            className="prose prose-sm sm:prose-base lg:prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: displayBody }}
          />

          {postId && <RelatedPosts currentPostId={postId} />}
        </article>
      </main>

      <Footer onContactClick={() => setContactOpen(true)} />
    </div>
  );
};

export default BlogPost;
