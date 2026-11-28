export type SiteLanguage = "pt" | "en";

const routePairs = [
  { pt: "/", en: "/en" },
  { pt: "/acomodacoes", en: "/en/accommodations" },
  { pt: "/restaurante", en: "/en/restaurant" },
  { pt: "/lazer", en: "/en/leisure" },
  { pt: "/galeria", en: "/en/gallery" },
  { pt: "/contactos", en: "/en/contact" },
  { pt: "/sobre-nos", en: "/en/about-us" },
  { pt: "/blog", en: "/en/blog" },
] as const;

const normalizePath = (pathname: string) => {
  if (pathname === "/") return pathname;
  return pathname.replace(/\/+$/, "");
};

export const getLanguageFromPath = (pathname: string): SiteLanguage =>
  /^\/en(?:\/|$)/.test(pathname) ? "en" : "pt";

export const localizePath = (pathname: string, language: SiteLanguage) => {
  const normalizedPath = normalizePath(pathname);
  const currentLanguage = getLanguageFromPath(normalizedPath);
  const portuguesePath = currentLanguage === "en"
    ? normalizedPath.replace(/^\/en(?=\/|$)/, "") || "/"
    : normalizedPath;

  const routePair = routePairs.find((route) => route.pt === portuguesePath || route.en === normalizedPath);
  if (routePair) return routePair[language];

  const blogPostMatch = portuguesePath.match(/^\/blog\/([^/]+)$/);
  if (blogPostMatch) {
    return language === "en" ? `/en/blog/${blogPostMatch[1]}` : portuguesePath;
  }

  if (language === "en") {
    return currentLanguage === "en" ? normalizedPath : `/en${normalizedPath === "/" ? "" : normalizedPath}`;
  }

  return currentLanguage === "en" ? portuguesePath : normalizedPath;
};