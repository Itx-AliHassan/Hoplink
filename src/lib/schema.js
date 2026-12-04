import { z } from "zod";

const linkSchema = z.object({
    originalUrl: z.url({
        protocol: /^https?$/,
        error: "Please enter a valid HTTP or HTTPS URL"
    }),
    isDynamic: z.boolean(),
    isPrivate: z.boolean(),
});

export { linkSchema }