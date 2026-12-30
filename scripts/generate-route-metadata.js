
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const distDir = path.resolve("dist");

// Replace this with your PUBLIC, direct image URL.
// It must point to the actual image, not an imgbb webpage.
const socialImage = "https://i.ibb.co/pvK1nBWt/Full-logo.png";

const baseUrl = "https://hoplink.netlify.app";

const routes = [
    {
        path: "about",
        title: "About HopLink | Short Links. More Control.",
        description:
            "Learn about HopLink, a URL shortener designed to make creating and managing short links simple and flexible.",
        robots: "index, follow",
    },
    {
        path: "contact",
        title: "Contact HopLink | Get in Touch",
        description:
            "Have a question, found a bug, or want to discuss a collaboration? Get in touch with the developer behind HopLink.",
        robots: "index, follow",
    },
    {
        path: "sign-in",
        title: "Sign In | HopLink",
        description: "Sign in to your HopLink account.",
        robots: "noindex, follow",
    },
    {
        path: "sign-up",
        title: "Create an Account | HopLink",
        description: "Create your HopLink account.",
        robots: "noindex, follow",
    },
    {
        path: "sso-callback",
        title: "Authentication | HopLink",
        description: "Completing HopLink authentication.",
        robots: "noindex, nofollow",
    },
    {
        path: "dashboard",
        title: "Dashboard | HopLink",
        description: "Manage your HopLink account.",
        robots: "noindex, nofollow",
    },
    {
        path: "links",
        title: "My Links | HopLink",
        description: "Manage your short links with HopLink.",
        robots: "noindex, nofollow",
    },
    {
        path: "analytics",
        title: "Analytics | HopLink",
        description: "View your HopLink link analytics.",
        robots: "noindex, nofollow",
    },
    {
        path: "settings",
        title: "Settings | HopLink",
        description: "Manage your HopLink account settings.",
        robots: "noindex, nofollow",
    },
];

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        };

        return entities[character];
    });
}

function replaceMeta(html, attribute, key, content) {
    const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const pattern = new RegExp(
        `<meta\\b(?=[^>]*\\b${attribute}=["']${escapedKey}["'])[^>]*>`,
        "i"
    );

    if (!pattern.test(html)) {
        throw new Error(`Missing meta tag: ${attribute}="${key}"`);
    }

    return html.replace(
        pattern,
        `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`
    );
}

function generatePage(baseHtml, route) {
    const url = `${baseUrl}/${route.path}`;

    let html = baseHtml;

    html = html.replace(
        /<title>[\s\S]*?<\/title>/i,
        `<title>${escapeHtml(route.title)}</title>`
    );

    const canonicalPattern =
        /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i;

    if (!canonicalPattern.test(html)) {
        throw new Error("Missing canonical link in index.html");
    }

    html = html.replace(
        canonicalPattern,
        `<link rel="canonical" href="${escapeHtml(url)}" />`
    );

    html = replaceMeta(html, "name", "description", route.description);
    html = replaceMeta(html, "name", "robots", route.robots);

    html = replaceMeta(html, "property", "og:title", route.title);
    html = replaceMeta(html, "property", "og:description", route.description);
    html = replaceMeta(html, "property", "og:url", url);
    html = replaceMeta(html, "property", "og:image", socialImage);
    html = replaceMeta(html, "property", "og:image:alt", route.title);

    html = replaceMeta(html, "name", "twitter:title", route.title);
    html = replaceMeta(html, "name", "twitter:description", route.description);
    html = replaceMeta(html, "name", "twitter:image", socialImage);
    html = replaceMeta(html, "name", "twitter:image:alt", route.title);

    return html;
}

async function main() {
    const baseHtml = await readFile(
        path.join(distDir, "index.html"),
        "utf8"
    );

    for (const route of routes) {
        const routeDir = path.join(distDir, route.path);

        await mkdir(routeDir, { recursive: true });

        const generatedHtml = generatePage(baseHtml, route);

        await writeFile(
            path.join(routeDir, "index.html"),
            generatedHtml,
            "utf8"
        );

        console.log(`Generated metadata: /${route.path}`);
    }

    console.log("Route metadata generation completed!");
}

main().catch((error) => {
    console.error("Metadata generation failed:", error);
    process.exit(1);
});
