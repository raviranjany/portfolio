import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import PageIntro from "@/components/PageIntro";
import { profile } from "@/data/profile";
import { site } from "@/lib/metadata";

export const metadata: Metadata = {
  metadataBase: site,
  title: profile.name,
};

const themeScript = `
  try {
    document.documentElement.dataset.theme =
      localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
  } catch {
    document.documentElement.dataset.theme = "dark";
  }
`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Full Stack Developer",
  url: site.href,
  sameAs: [profile.github, profile.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <ThemeProvider>
          <PageIntro />
          <Navbar />
          {children}
          <footer className="border-t border-[var(--border)] bg-[var(--background-secondary)]">
            <div className="container-custom flex flex-wrap items-center justify-between gap-6 py-10">
              <div>
                <p className="font-semibold">{profile.name}</p>
                <a className="break-all text-sm text-[var(--text-muted)]" href={"mailto:" + profile.email}>{profile.email}</a>
              </div>
              <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 text-sm font-medium">
                <a href={profile.github}>GitHub</a>
                <a href={profile.linkedin}>LinkedIn</a>
                <a href="/resume.pdf">Resume</a>
                <Link className="btn-primary" href="/contact">Get in touch</Link>
              </nav>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
