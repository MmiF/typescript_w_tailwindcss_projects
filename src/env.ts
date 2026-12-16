import { z } from "zod";

const envSchema = z.object({
  VITE_UNSPLASH_ACCESS_KEY: z
    .string()
    .min(1, "Unsplash API key is missing in .env"),
});

export const env = envSchema.parse(import.meta.env);
