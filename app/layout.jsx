import "./globals.css";
import Link from "next/link";
import { S, SITE_URL } from "@/lib/utils";
import { StoreProvider } from "@/components/StoreProvider";
import {
  CartDrawer,
  DemoRibbon,
  HashRedirect,
  Header,
  Intro,
  LogoText,
  NewsletterForm,
  RevealObserver,
  SearchOverlay,
  Toasts,
} from "@/components/chrome";
import { LogoMark } from "@/components/icons";

const favicon =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='32' fill='%231d3527'/%3E%3Cpath d='M32 14c5 7 6 14 0 24-6-10-5-17 0-24z' fill='%23d9ab4a'/%3E%3Cpath d='M18 24c8 2 13 7 14 14-8 0-13-5-14-14zM46 24c-8 2-13 7-14 14 8 0 13-5 14-14z' fill='%23d9ab4a' opacity='.8'/%3E%3C/svg%3E";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Ayubhakti · Classical Ayurveda", template: "%s · Ayubhakti" },
  description:
    "Ayubhakti: classical Ayurvedic remedies made as the ancient texts prescribe, with lab-tested batches you can verify online.",
  icons: { icon: favicon },
  openGraph: { siteName: "Ayubhakti", type: "website", locale: "en_IN" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1d3527",
};

// Hides the opening ceremony before first paint for visitors who already saw it this session.
const introScript = `try{if(sessionStorage.getItem("ayu_intro"))document.documentElement.classList.add("intro-seen")}catch(e){}`;

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="foot-grid">
          <div>
            <Link href="/" className="logo">
              <LogoMark full={false} />
              <LogoText />
            </Link>
            <p style={{ fontSize: ".9rem" }}>
              Devotion to life. Classical Ayurvedic remedies, prepared as the ancient physicians prescribed and tested
              batch by batch.
            </p>
            <p className="foot-licence">
              {S.licence}<br />{S.gmp}<br />{S.fssai}
            </p>
          </div>
          <div>
            <h4>Shop</h4>
            <Link href="/shop">All remedies</Link>
            <Link href="/shop?cat=Rasayana">Rasayana</Link>
            <Link href="/shop?cat=Churna">Churna</Link>
            <Link href="/shop?cat=Vati">Vati</Link>
            <Link href="/wishlist">Wishlist</Link>
          </div>
          <div>
            <h4>Discover</h4>
            <Link href="/heritage">Our heritage</Link>
            <Link href="/herbs">Herb library</Link>
            <Link href="/verify">Verify a batch</Link>
            <Link href="/account">My account</Link>
          </div>
          <div>
            <h4>Seasonal wisdom</h4>
            <NewsletterForm />
            <p style={{ fontSize: ".85rem" }}>
              {S.address}<br />{S.phone}<br />{S.email}
            </p>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Ayubhakti. All rights reserved.</span>
          <span className="foot-shloka">सर्वे सन्तु निरामयाः</span>
          <span>Statements based on classical Ayurvedic texts.</span>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Mulish:wght@400;600;700;800&family=Tiro+Devanagari+Sanskrit:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <StoreProvider>
          <Intro />
          <DemoRibbon />
          <Header />
          <main id="app" tabIndex={-1}>{children}</main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
          <Toasts />
          <RevealObserver />
          <HashRedirect />
        </StoreProvider>
      </body>
    </html>
  );
}
