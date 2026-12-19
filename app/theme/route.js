import { cookies } from "next/headers";

const pages = new Set(["/", "/portfolio", "/resume", "/contact"]);

export async function POST(request) {
  const form = await request.formData();
  const path = form.get("returnTo");
  const destination = pages.has(path) ? path : "/";
  const cookieStore = await cookies();
  const dark = cookieStore.get("theme")?.value !== "light";

  cookieStore.set("theme", dark ? "light" : "dark", {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return new Response(null, {
    status: 303,
    headers: { Location: destination },
  });
}
