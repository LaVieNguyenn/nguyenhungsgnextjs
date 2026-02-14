import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { ClientEffects } from "./components/client-effects";
import { ScrollTopButton } from "./components/scroll-top";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";

export const metadata: Metadata = {
  title: "Nguyễn Hùng SG Construction",
  description: "Xây dựng niềm tin, dựng xây tương lai",
  icons: {
    icon: "/assets/img/logo.png",
    shortcut: "/assets/img/logo.png",
    apple: "/assets/img/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900&family=Open+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500;1,600;1,700;1,800&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800&display=swap"
          rel="stylesheet"
        />
        <link href="/assets/vendor/bootstrap/css/bootstrap.min.css" rel="stylesheet" />
        <link href="/assets/vendor/bootstrap-icons/bootstrap-icons.css" rel="stylesheet" />
        <link href="/assets/vendor/fontawesome-free/css/all.min.css" rel="stylesheet" />
        <link href="/assets/vendor/aos/aos.css" rel="stylesheet" />
        <link href="/assets/css/main.css" rel="stylesheet" />
      </head>
      <body className="index-page">
        <Script id="ignore-extension-errors" strategy="beforeInteractive">
          {`window.addEventListener('unhandledrejection', function (event) {
  var reason = event && event.reason;
  var message = typeof reason === 'string' ? reason : (reason && reason.message) || '';
  if (message.includes('Could not establish connection') || message.includes('Receiving end does not exist')) {
    event.preventDefault();
  }
});`}
        </Script>
        <ClientEffects />
        <SiteHeader />
        {children}
        <SiteFooter />
        <ScrollTopButton />
        <div id="preloader" />
      </body>
    </html>
  );
}
