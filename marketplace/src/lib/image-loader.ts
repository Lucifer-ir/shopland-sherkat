export default function imageLoader({ src }: { src: string }) {
  const basePath = process.env.GITHUB_PAGES === "true" ? "/shopland-sherkat" : "";
  if (/^https?:\/\//.test(src) || src.startsWith("data:")) return src;
  return `${basePath}${src.startsWith("/") ? src : `/${src}`}`;
}
