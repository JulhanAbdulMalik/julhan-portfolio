import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { blogPosts, getBlogPostBySlug } from "@/data/blogData";
import { BlogPostClient } from "./BlogPostClient";
import { JsonLd } from "@/components/seo/JsonLd";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static routes for all blog posts at build time
export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

// Generate rich dynamic SEO metadata per article
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Artikel Tidak Ditemukan",
    };
  }

  const canonicalUrl = `https://julhan.my.id/artikel/${post.slug}`;

  return {
    title: post.titleId,
    description: post.excerptId,
    authors: [{ name: post.author.name, url: "https://julhan.my.id" }],
    keywords: post.tags,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.titleId,
      description: post.excerptId,
      url: canonicalUrl,
      siteName: "Julhan A Malik - Portfolio & Artikel Software Engineering",
      type: "article",
      locale: "id_ID",
      authors: [post.author.name],
    },
    twitter: {
      card: "summary_large_image",
      title: post.titleId,
      description: post.excerptId,
    },
  };
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  const articleUrl = `https://julhan.my.id/artikel/${post.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: "https://julhan.my.id",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Artikel",
            item: "https://julhan.my.id/artikel",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.titleId,
            item: articleUrl,
          },
        ],
      },
      {
        "@type": "Article",
        headline: post.titleId,
        description: post.excerptId,
        image: "https://julhan.my.id/opengraph-image",
        inLanguage: "id-ID",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": articleUrl,
        },
        author: {
          "@type": "Person",
          name: post.author.name,
          url: "https://julhan.my.id",
        },
        publisher: {
          "@type": "Person",
          name: "Julhan Abdul Malik",
          url: "https://julhan.my.id",
        },
        keywords: post.tags.join(", "),
      },
    ],
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <BlogPostClient post={post} prevPost={prevPost} nextPost={nextPost} />
    </>
  );
}
