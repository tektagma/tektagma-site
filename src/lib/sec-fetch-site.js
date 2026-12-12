export function allowsStateChange(request) {
  const site = request.headers.get("sec-fetch-site");
  return site === "same-origin" || site === "none";
}
