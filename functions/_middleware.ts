export async function onRequest(context: {
  request: Request;
  next: () => Promise<Response>;
}) {
  const url = new URL(context.request.url);

  if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
    const normalized = url.pathname.replace(/\/+$/, "") || "/";
    url.pathname = normalized;
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
