// /about redirects to /resume where the About section now lives.
export function GET() {
  return new Response(null, {
    status: 307,
    headers: { Location: "/resume" },
  });
}
