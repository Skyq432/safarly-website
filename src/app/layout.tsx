import type { Metadata, Viewport } from "next";
import CookieConsent from "@/components/CookieConsent";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.safarlytravels.com"), // proposed domain, still to be approved
  title: { default: "Safarly Travels · Umrah, group trips and holidays", template: "%s" },
  description: "Umrah, group trips and holidays from London and Lagos, planned with care.",
  icons: { icon: "/favicon.ico" },
  openGraph: { siteName: "Safarly Travels", type: "website", locale: "en_GB" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#152f40" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a className="skiplink" href="#content">Skip to content</a>
        <div id="content">{children}</div>
        <CookieConsent />
      </body>
    </html>
  );
}
