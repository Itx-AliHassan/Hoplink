import z from "zod";

const createLinkSchema = z.object({
    url: z.httpUrl(),
    isDynamic: z.boolean(),
    isPrivate: z.boolean()
})

const redirectUserSchema = z.object({
    shortCode: z.number()
})

export { createLinkSchema, redirectUserSchema }