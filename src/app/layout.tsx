import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { PageContainer } from "@/components/layout";
import { StructuredData } from "@/components/layout/StructuredData";
import { siteConfig } from "@/lib/config";
import { WebVitals } from "@/components/ui/WebVitals";
import { PWAManager } from "@/components/ui/PWAManager";
import { ConsentBanner } from "@/components/ui/ConsentBanner";
import { ConsentInit } from "@/components/ui/ConsentInit";
import { Contentsquare } from "@/components/ui/Contentsquare";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  fallback: ["system-ui", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nesscotech.com"),
  title: {
    default: "Nessco Tech Services | Tampa Bay IT Support",
    template: "%s",
  },
  description: "Managed IT services, cybersecurity, cloud, and network support for Tampa Bay businesses.",
  authors: [{ name: "Nessco Tech Services" }],
  creator: "Nessco Tech Services",
  publisher: "Nessco Tech Services",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nesscotech.com/",
    siteName: "Nessco Tech Services",
    title: "Nessco Tech Services | Tampa Bay IT Support",
    description: "Managed IT, cybersecurity, cloud, and network services for Tampa Bay businesses.",
    images: [
      {
        url: "https://nesscotech.com/hero/homepage-hero.webp",
        width: 1200,
        height: 630,
        alt: "Nessco Tech Services — Tampa Bay IT Support",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nessco Tech Services | Managed IT & Cybersecurity",
    description: "Managed IT, cybersecurity, cloud, network and backup services for Tampa Bay businesses.",
  },
  
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1020" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0ea5e9" />
        
        
        
{/* Google Analytics 4 — set NEXT_PUBLIC_GA_ID to enable */}
        {gaId && (
          <Script
            id="ga4-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('consent', 'default', {
                  'ad_storage': 'granted',
                  'analytics_storage': 'granted',
                  'ad_user_data': 'granted',
                  'ad_personalization': 'granted'
                });
                gtag('config', '${gaId}', { send_page_view: true });
                (function() {
                  var s = document.createElement('script');
                  s.async = true;
                  s.src = 'https://www.googletagmanager.com/gtag/js?id=${gaId.toLowerCase()}';
                  document.head.appendChild(s);
                })();
              `,
            }}
          />
        )}
        
        {/* Privacy-friendly, cookie-free analytics (see Privacy Policy).
            NEXT_PUBLIC_PLAUSIBLE_DOMAIN overrides the default site domain,
            e.g. for staging. Self-hosted Plausible: point src at your instance. */}
        <Script
          src="https://plausible.io/js/script.js"
          data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || siteConfig.domain}
          strategy="afterInteractive"
        />
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("nessco-theme");if(t==="light"){document.documentElement.dataset.theme="light"}else{document.documentElement.dataset.theme="dark"}}catch(e){}`,
          }}
        />
        {/* Conversion link tracking: phone_click / email_click fire once per user action. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var push=function(n,p){try{if(window.dataLayer){window.dataLayer.push({event:n,...(p||{})})}catch(e){}}try{if(typeof window.gtag==='function'){window.gtag('event',n,p||{})}catch(e){}}try{if(typeof window.plausible==='function'){window.plausible(n,{props:{}})}catch(e){}}};document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var h=a.getAttribute('href')||'';if(h.startsWith('tel:'))push('phone_click');if(h.startsWith('mailto:'))push('email_click');});})()`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){navigator.serviceWorker.register('/sw.js').catch(()=>{})}`,
          }}
        />
      </head>
<body className="min-h-full flex flex-col">
      <WebVitals />
        <PWAManager />
        <StructuredData />
        <Contentsquare />
        <PageContainer>{children}</PageContainer>
        {/* <ConsentBanner /> */}
        <ConsentInit />
      </body>
    </html>
  );
}