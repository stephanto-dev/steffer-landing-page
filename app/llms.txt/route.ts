import { client } from "@/sanity/client";
import { postsQuery } from "@/sanity/queries";
import { introduction } from "./content";

type Post = {
  title?: string;
  slug: { current: string };
  excerpt?: string;
};

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const posts = await client.fetch<Post[]>(postsQuery);
    const entries = posts.map((post) => {
      const title = (post.title || post.slug.current).replace(/\s+/g, " ").replace(/[[\]]/g, "\\$&").trim();
      const description = (post.excerpt || post.title || post.slug.current)
        .replace(/palavras-chave\s*:.*/is, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 160);
      return `- [${title}](https://www.steffer.com.br/blog/${encodeURIComponent(post.slug.current)}): ${description}`;
    });
    const blog = [
      "## Blog",
      "",
      "- [Blog da Steffer](https://www.steffer.com.br/blog): publicações sobre dados, automação e IA para empresas.",
      ...entries,
      "",
    ].join("\n");

    return new Response(introduction + blog, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (error) {
    console.error("Error fetching blog posts for llms.txt:", error);
    return new Response(introduction + [
      "## Blog",
      "",
      "- [Blog da Steffer](https://www.steffer.com.br/blog): publicações sobre dados, automação e IA para empresas.",
      "",
    ].join("\n"), {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}
