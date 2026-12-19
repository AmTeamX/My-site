import { renderOgImage } from "@/lib/renderOgImage";

export const runtime = "nodejs";
export const alt = "PWTeam | Pannawit Krutnak — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage();
}
