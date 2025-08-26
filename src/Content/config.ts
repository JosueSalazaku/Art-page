import { defineCollection, z } from "astro:content";

const bioCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    text: z.string(),
  }),
});

const artCollection = defineCollection({
  type: "content",
  schema: z.object({
    artImage: z.union([z.string(), z.array(z.string())]),
    artTitle: z.string(),
    artText: z.string(),
    year: z.number(),
    medium: z.string().optional(),
    dimensions: z.string().optional(),
    series: z.boolean().optional(),
  }),
});

export const collections = {
  bio: bioCollection,
  art: artCollection,
};
