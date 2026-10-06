import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/api";
import { NAME } from "@/lib/constants";
import markdownToHtml from "@/lib/markdownToHtml";
import Container from "@/app/_components/container";
import Header from "@/app/_components/header";
import { PostBody } from "@/app/_components/post-body";
import { PostHeader } from "@/app/_components/post-header";
import { AiDisclosure } from "@/app/_components/ai-disclosure";
import Comments from "@/app/_components/comments";

export default async function Post(props: Params) {
  const params = await props.params;
  const slugParam = params.slug;
  const slug = Array.isArray(slugParam) ? slugParam.join("/") : slugParam;
  const post = slug ? getPostBySlug(slug) : null;

  if (!post) {
    return notFound();
  }

  const content = await markdownToHtml(post.content || "");

  return (
    <main>
      <Container>
        <Header />
        <article className="mb-32">
          <PostHeader
            title={post.title}
            coverImage={post.coverImage}
            date={post.date}
            aiAssisted={post.aiAssisted}
          />
          <PostBody content={content} />
          {post.aiAssisted && <AiDisclosure />}
        </article>
        <Comments slug={slug} />
      </Container>
    </main>
  );
}

type Params = {
  params: Promise<{
    slug: string | string[];
  }>;
};

export async function generateMetadata(props: Params): Promise<Metadata> {
  const params = await props.params;
  const slugParam = params.slug;
  const slug = Array.isArray(slugParam) ? slugParam.join("/") : slugParam;
  const post = slug ? getPostBySlug(slug) : null;

  if (!post) {
    return notFound();
  }

  const title = `${post.title} | ${NAME} blog`;

  return {
    title,
    openGraph: {
      title,
      images: [post.ogImage.url],
    },
  };
}

// 미리 만든 경로 외에는 404. 켜 두면 봇이 찌르는 임의 주소마다 ISR Write 가 쌓인다.
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = getAllPosts({ includeDrafts: true });

  return posts.map((post) => ({
    slug: post.slug.split("/"),
  }));
}
