import api from "@/components/api/api";
import { createLinkSchema, redirectUserSchema } from "@/lib/schema";

async function createLink({ url, isDynamic, isPrivate, token }) {
    const linkData = { url, isDynamic, isPrivate, token }
    const result = createLinkSchema.safeParse(linkData)
    console.log(linkData)

    if (result.error) {
        console.log(result.error)
        return result.error
    }

    const res = await api.post(
        "/link/create-link",
        linkData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }
    )
    console.log(res);

    return res
}

async function redirectUser({ shortCode, token }) {
    const result = redirectUserSchema.safeParse({ shortCode })

    if (result.error) {
        console.log(result.error)
        return result.error
    }

    const res = await api.get(`link/redirect/${shortCode}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })

    return res
}

async function getUserLinks({ token }) {
    const res = await api.get("/link/my-links",
        {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
    return res
}

async function deleteLink({ shortCode, token }) {
    const result = redirectUserSchema.safeParse({ shortCode })

    if (result.error) {
        console.log(result.error)
        return result.error
    }

    const res = api.delete(`link/delete-link/${shortCode}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })

    return res
}

async function updateLink({ shortCode, url, isDynamic, isPrivate, token }) {
    const linkData = { url, isDynamic, isPrivate }
    const result = createLinkSchema.safeParse(linkData)

    if (result.error) {
        console.log(result.error)
        return result.error
    }

    const res = await api.post(`/link/delete-link/${shortCode}`, linkData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }
    )
    console.log(res);

    return res
}

async function getLinkInfo({ shortCode, token }) {
    const result = redirectUserSchema.safeParse({ shortCode })

    if (result.error) {
        console.log(result.error)
        return result.error
    }

    const res = await api.get(`link/link/${shortCode}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })

    return res
}

export { createLink, redirectUser, deleteLink, getUserLinks, updateLink, getLinkInfo }