// A real navigation (rather than a same-document hash change) also
// dismisses the native mobile popover when JavaScript has not hydrated.
export function GET() {
  return new Response(null, {
    status: 307,
    headers: { Location: "/#about" },
  });
}
