import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata = {
  metadataBase: new URL("https://snehageorge.in"),
  title: {
    default: "Sneha George | Full-Stack Developer & Website Specialist",
    template: "%s | Sneha George"
  },
  description: "Sneha George is a full-stack software developer creating responsive websites, web applications and practical digital solutions.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://snehageorge.in",
    siteName: "Sneha George",
    title: "Sneha George | Full-Stack Developer & Website Specialist",
    description: "Websites, full-stack applications and ongoing development support."
  },
  twitter: {
    card: "summary_large_image",
    title: "Sneha George | Full-Stack Developer",
    description: "Responsive websites, web applications and digital solutions."
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
