import type { MetadataRoute } from "next";

import { client } from "@/sanity/client";
import { postSlugsQuery } from "@/sanity/queries";

type PostSlugEntry = {
  slug: string;
  _updatedAt?: string;
  publishedAt?: string;
};

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.steffer.com.br";
  const staticLastModified = "2026-12-01";
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: staticLastModified },
    { url: `${baseUrl}/sobre`, lastModified: staticLastModified },
    { url: `${baseUrl}/blog`, lastModified: staticLastModified },
    { url: `${baseUrl}/servicos/desenvolvimento-de-software`, lastModified: staticLastModified },
    { url: `${baseUrl}/servicos/sites-e-landing-pages`, lastModified: staticLastModified },
    { url: `${baseUrl}/servicos/consultoria-automacao`, lastModified: staticLastModified },
    { url: `${baseUrl}/servicos/dados-dashboards`, lastModified: staticLastModified },
    { url: `${baseUrl}/teko`, lastModified: staticLastModified },
    { url: `${baseUrl}/vysion`, lastModified: "2026-12-07" },
    { url: `${baseUrl}/cases/hospital-felicio-rocho`, lastModified: staticLastModified },
    { url: `${baseUrl}/clientes`, lastModified: "2026-12-03" },
    { url: `${baseUrl}/diagnostico-gratuito`, lastModified: staticLastModified },
    { url: `${baseUrl}/solucoes/atendimento-whatsapp-com-ia`, lastModified: staticLastModified },
    { url: `${baseUrl}/solucoes/automacao-com-ia-para-ecommerce`, lastModified: staticLastModified },
    { url: `${baseUrl}/solucoes/software-sob-medida-para-pme`, lastModified: staticLastModified },
    { url: `${baseUrl}/solucoes/dev-agencia-ou-consultoria`, lastModified: staticLastModified },
    { url: `${baseUrl}/politica-de-privacidade`, lastModified: "2026-12-09" },
  ];

  try {
    const posts = await client.fetch<PostSlugEntry[]>(
      postSlugsQuery,
      {},
    );
    const postRoutes = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post._updatedAt || post.publishedAt,
    }));

    return [...staticRoutes, ...postRoutes];
  } catch (error) {
    console.error("Error fetching blog posts for sitemap:", error);
    return staticRoutes;
  }
}
