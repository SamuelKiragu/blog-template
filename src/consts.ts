import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "BLOG TEMPLATE",
  EMAIL: "your-email@domain",
  NUM_POSTS_ON_HOMEPAGE: 2,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "Blog Template is a minimal and lightweight blog and portfolio",
};

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "A collection of articles on topics I am passionate about.",
};

export const SOCIALS: Socials = [
  {
    NAME: "github",
    HREF: "https://github.com/markhorn-dev"
  }
];
