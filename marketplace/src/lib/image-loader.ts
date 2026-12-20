export default function imageLoader({ src }: { src: string }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (/^https?:\/\//.test(src) || src.startsWith("data:")) return src;
  return `${basePath}${src.startsWith("/") ? src : `/${src}`}`;
}
