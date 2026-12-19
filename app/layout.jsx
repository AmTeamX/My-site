import { ToastContainer } from "react-toastify";
import { cookies } from "next/headers";
import "./globals.css";
import "./responsive.css";
import "./theme.css";

export const metadata = {
  metadataBase: new URL("https://profile.teampk.site"),
  title: "PWTeam | Pannawit Krutnak",
  description:
    "Pannawit Krutnak (Team) — Software Engineer. Web, Mobile, AI/ML projects. Portfolio, resume, and contact.",
  openGraph: {
    title: "PWTeam | Pannawit Krutnak",
    description:
      "Software Engineer portfolio showcasing web, mobile, and AI/ML projects.",
    url: "https://profile.teampk.site/",
  },
  twitter: {
    card: "summary_large_image",
    title: "PWTeam | Pannawit Krutnak",
    description:
      "Software Engineer portfolio showcasing web, mobile, and AI/ML projects.",
  },
  alternates: { canonical: "https://profile.teampk.site/" },
};

export default async function RootLayout({ children }) {
  const themeCookie = (await cookies()).get("theme")?.value;
  const dark = themeCookie !== "light";
  return (
    <html lang="en" className={dark ? "dark" : undefined} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/assets/img/brand/web-icon.png" type="image/png" />
        <meta name="color-scheme" content={dark ? "dark" : "light"} />
        <meta name="theme-color" content={dark ? "#011627" : "#eaeaea"} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Pannawit Krutnak",
              alternateName: ["PWTeam", "Team"],
              url: "https://profile.teampk.site/",
              sameAs: [
                "https://github.com/AmTeamX",
                "https://www.linkedin.com/in/pannawit-krutnak-9728562a8/",
              ],
              jobTitle: "Software Engineer AI Intern | Full-Stack Developer",
              nationality: "Thai",
            }),
          }}
        />
      </head>
      <body>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar
          closeOnClick
          pauseOnHover
        />
        {children}
      </body>
    </html>
  );
}
