export const CONTACT = {
  email: "contato@steffer.com.br",
  whatsapp: {
    number: "+5537998652419",
    display: "(37) 99865-2419",
    link: "https://wa.me/5537998652419",
  },
} as const;

export const DEFAULT_OG_IMAGE = {
  url: "https://www.steffer.com.br/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Steffer - Tecnologia sob medida para o seu negócio",
  type: "image/png" as const,
};

export const INDEXNOW_KEY = "0373a29abe7428d333fe8e7840de8658";

/**
 * Date of the published privacy policy, shown on the policy page. Changing it asks
 * every visitor for consent again, because they agreed to the previous text.
 */
export const PRIVACY_POLICY_VERSION = "2026-12-28";
