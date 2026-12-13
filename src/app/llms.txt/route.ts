import { site } from "@/content";
import { profileText } from "@/lib/profile";

// llms.txt (llmstxt.org): a plain-text profile for AI crawlers, built from the same content as the page.
export function GET() {
  const cv = `${site.url}${site.cv.split("?")[0]}`;
  const body = `# ${site.name}

> AI & full-stack engineer and Software Engineering student at COMSATS University Islamabad (Wah). Builds full-stack products and the AI systems inside them.

## Links
- [Portfolio](${site.url}): projects, research, journey, awards, sessions and testimonials
- [Resume (PDF)](${cv})
- [GitHub](${site.github})
- [LinkedIn](${site.linkedin})
- [Looponics, his agency](${site.agency})

## Profile
${profileText()}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
