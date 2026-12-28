import { personalDetails, socialMediaUrl } from "../Details";

const BASE_TITLE = "Nirbhay Yadav | Full-Stack, 3D Web & AI/ML Engineer";
const BASE_DESC =
  "Case-study-first engineering portfolio featuring Escape_Room (3D multiplayer Three.js/TS game), Project_cafe (React Native Expo + Node/Express), and SIH 2026 PackInspect AI.";

function setMetaTag(attr, key, content) {
  if (typeof document === "undefined") return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setJsonLd(id, data) {
  if (typeof document === "undefined") return;
  let script = document.getElementById(id);
  if (!data) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function applyDefaultSeo() {
  document.title = BASE_TITLE;
  setMetaTag("name", "description", BASE_DESC);
  setMetaTag("property", "og:title", BASE_TITLE);
  setMetaTag("property", "og:description", BASE_DESC);
  setMetaTag("property", "og:url", `${personalDetails.siteUrl}/`);
  setMetaTag("property", "og:type", "website");
  setMetaTag("name", "twitter:title", BASE_TITLE);
  setMetaTag("name", "twitter:description", BASE_DESC);
  setJsonLd("ld-software-source", null);
}

export function applyProjectSeo(project) {
  if (!project) {
    applyDefaultSeo();
    return;
  }

  const pageTitle = `${project.title} — Case Study | Nirbhay Yadav`;
  const pageUrl = `${personalDetails.siteUrl}/projects/${project.slug}`;

  document.title = pageTitle;
  setMetaTag("name", "description", project.summary);
  setMetaTag("property", "og:title", pageTitle);
  setMetaTag("property", "og:description", project.summary);
  setMetaTag("property", "og:url", pageUrl);
  setMetaTag("property", "og:type", "article");
  setMetaTag("name", "twitter:title", pageTitle);
  setMetaTag("name", "twitter:description", project.summary);

  setJsonLd("ld-software-source", {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.summary,
    url: pageUrl,
    codeRepository: project.githubLink || socialMediaUrl.github,
    programmingLanguage: project.techstack,
    author: {
      "@type": "Person",
      name: personalDetails.name,
      url: personalDetails.siteUrl,
    },
  });
}

