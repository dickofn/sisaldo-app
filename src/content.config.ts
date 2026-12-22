import { defineCollection } from "astro:content";
import { docsLoader, i18nLoader } from "@astrojs/starlight/loaders";
import { docsSchema, i18nSchema } from "@astrojs/starlight/schema";

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  // The words Starlight has no Indonesian for: search results, the 404 page, spoken labels.
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
