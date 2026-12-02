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

const contactCollection = defineCollection({
  type: "content",
  schema: z.object({
    heading: z.string(),
    intro: z.string(),
    email: z.string().optional(),
    instagram: z.string().optional(),
    location: z.string().optional(),
  }),
});

export const collections = {
  bio: bioCollection,
  art: artCollection,
  contact: contactCollection,
};
