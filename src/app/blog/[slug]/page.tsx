import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { shell } from "~/components/Page";
import { formatDate, getAllPosts, getPost } from "~/lib/posts";
import { renderMarkdown } from "~/lib/markdown";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => getAllPosts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  return (
    <main id="main" className={`${shell} pt-10 pb-16 sm:pt-14`}>
      <Link href="/blog" className="link text-sm text-muted">
        All posts
      </Link>
      <h1 className="display mt-5 max-w-[20ch] text-4xl sm:text-5xl">{post.title}</h1>
      <p className="mt-4 text-muted">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      {post.coverImage && (
        <Image
          src={post.coverImage}
          alt=""
          width={1200}
          height={600}
          priority
          className="mt-8 aspect-[2/1] w-full max-w-4xl rounded-3xl border border-line object-cover"
        />
      )}
      {/* Markdown comes from this repo's own _posts folder, so it is trusted. */}
      <article
        className="prose prose-lg mt-10 max-w-[60ch] border-t border-line pt-10"
        dangerouslySetInnerHTML={{ __html: await renderMarkdown(post.content) }}
      />
    </main>
  );
}
