import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://andibeqiri.github.io/",
    title: "Andi Beqiri's blog",
    description: "Notes and writing by Andi Beqiri.",
    author: "Andi Beqiri",
    profile: "https://andibeqiri.github.io/",
    ogImage: "og-default.svg",
    lang: "en",
    timezone: "UTC",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/andibeqiri",
      linkTitle: "Andi Beqiri's blog on GitHub",
    },
    {
      name: "x",
      url: "https://x.com/_andibeqiri_",
      linkTitle: "Andi Beqiri's blog on X",
    },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/in/andi-beqiri/",
      linkTitle: "Andi Beqiri's blog on LinkedIn",
    },
    {
      name: "mastodon",
      url: "https://mastodon.social/@_andibeqiri_",
      linkTitle: "Andi Beqiri's blog on Mastodon",
    },
  ],
  shareLinks: [
    {
      name: "whatsapp",
      url: "https://wa.me/?text=",
      linkTitle: "Share this post via WhatsApp",
    },
    {
      name: "facebook",
      url: "https://www.facebook.com/sharer.php?u=",
      linkTitle: "Share this post on Facebook",
    },
    {
      name: "x",
      url: "https://x.com/intent/post?url=",
      linkTitle: "Share this post on X",
    },
    {
      name: "telegram",
      url: "https://t.me/share/url?url=",
      linkTitle: "Share this post via Telegram",
    },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/sharing/share-offsite/?url=",
      linkTitle: "Share this post on LinkedIn",
    },
    {
      name: "mail",
      url: "mailto:?subject=See%20this%20post&body=",
      linkTitle: "Share this post via email",
    },
  ],
});
