import type { Metadata } from "next";
import { CloudProductPage } from "@/components/sections/CloudProductPage";
import { CloudFeatures } from "@/components/sections/CloudFeatures";

export const metadata: Metadata = {
  title: "WordPress Hosting in Nigeria — Coming Soon on NextGen Cloud",
  description:
    "WordPress hosting on NextGen's own network in Lagos. Installed, secured and backed up for you, with mailboxes included. Coming soon. Join the list.",
  alternates: { canonical: "/cloud/wordpress-hosting" },
};

const features = [
  { t: "Ready to log in", d: "We install WordPress for you. You get a link and a login, and you start to write." },
  { t: "A copy every day", d: "We keep a daily copy of your site in another place, so a mistake is not a disaster." },
  { t: "A safe place to test", d: "Try a new theme or plugin on a staging copy before your visitors see it." },
  { t: "We move your site", d: "Tell us where your WordPress site is now, and we bring it across as part of the set-up." },
  { t: "Close to your visitors", d: "Your site sits in Lagos, so pages have a short trip to people in Nigeria." },
  { t: "Email included", d: "Every plan comes with mailboxes on your own domain." },
];

export default function CloudWordPressPage() {
  return (
    <CloudProductPage
      slug="wordpress"
      heroTitle={<>WordPress, <span className="text-flow">without the headache.</span></>}
      benefitTitle={<>You write. <span className="text-[var(--color-brand-orange)]">We look after it.</span></>}
      whoFor={["Bloggers", "Online shops", "Schools", "Churches & NGOs", "Agencies"]}
      detail="WordPress is free and very popular, but somebody must install it, protect it and copy it every day. On NextGen Cloud, that somebody is us."
      extra={<CloudFeatures eyebrow="What you get" title={<>The boring parts, <span className="accent-word">done.</span></>} features={features} />}
      faqs={[
        { q: "Is it different from web hosting?", a: "It runs on the same plans and costs the same. The difference is that WordPress is already installed and set up when you get it." },
        { q: "Can I use my own theme and plugins?", a: "Yes. It is a normal WordPress site, and you are the administrator." },
        { q: "Can you move my site from another host?", a: "Yes. Tell us where it is now, and we move it as part of the set-up." },
        { q: "When does it open?", a: "We have not set a public date. Join the list and we will tell you when it opens." },
      ]}
      ctaTitle={<>Your next WordPress home.</>}
      ctaLede="Join the list and we will tell you when it opens."
    />
  );
}
