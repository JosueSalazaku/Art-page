import { defineCollection, z } from "astro:content";

const bioCollection = defineCollection({
  type: "content",
  schema: z.object({
    bioTitle: z.string(),
    bioText: z.string(),
    artTitle: z.string(),
    artText: z.string(),
  }),
});

const artCollection = defineCollection({
  type: "content",
  schema: z.object({
    artTitle: z.string(),
    artText: z.string(),
    year: z.number(),
    artImage: z.string().optional(), 
    medium: z.string().optional(), 
    dimensions: z.string().optional(), 
  }),
});

export const collections = {
  bio: bioCollection,
  art: artCollection,
};
