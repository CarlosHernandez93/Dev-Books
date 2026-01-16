import { defineCollection, z } from "astro:content";

const books = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    author: z.string(),
    img: z.string().url(),
    readTime: z.number(),
    description: z.string(),
    buy: z.object({
      spain: z.string().url(),
      us: z.string().url(),
    }),
  }),
});

export const collections = { books };
