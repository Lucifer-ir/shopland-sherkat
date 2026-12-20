export function assetPath(path: string) {
  const basePath = process.env.NODE_ENV === "production" ? "/shopland-sherkat" : "";
  if (/^(https?:)?\\/\\//.test(path) || path.startsWith("data:")) return path;
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}
