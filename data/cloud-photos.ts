/** One people photo per NextGen Cloud product (public/images/people ids). */
export const cloudPhotos: Record<string, { id: string; alt: string; position?: string }> = {
  hosting: { id: "life-shop", alt: "A shop owner smiling beside her fruit stall.", position: "50% 25%" },
  wordpress: { id: "page-speed", alt: "A woman with a laptop and a yellow phone.", position: "50% 25%" },
  domains: { id: "page-pay", alt: "A man at his laptop, looking at his phone.", position: "60% 30%" },
  email: { id: "life-work", alt: "A man in an orange jumper working on his laptop.", position: "50% 30%" },
  vps: { id: "banner-contact", alt: "An engineer with a laptop beside server racks.", position: "78% 30%" },
  build: { id: "enterprise", alt: "A business owner working at his desk on a laptop.", position: "70% 40%" },
  enterprise: { id: "life-team", alt: "Two colleagues talking across a meeting table.", position: "50% 35%" },
  "ai-builder": { id: "home-friends", alt: "Two friends laughing at a phone.", position: "50% 30%" },
  "seo-scan": { id: "why", alt: "A woman smiling at her desk with a laptop.", position: "50% 35%" },
};
