import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';
import './globals.css';
import SiteHeader from '../components/SiteHeader';
import FlightSearch from '../components/FlightSearch';
import EngagementWidgets from '../components/EngagementWidgets';

export const metadata: Metadata = {
  title: {
    default: 'FlightsDealFinder | Find your next flight',
    template: '%s | FlightsDealFinder',
  },
  description:
    'Discover domestic and international flight options, explore destinations and plan your next journey with FlightsDealFinder, operated by Flight Services.',
  metadataBase: new URL('https://www.flightsdealfinder.com'),
  openGraph: {
    title: 'FlightsDealFinder | Find your next flight',
    description:
      'Explore flight options and discover your next destination with FlightsDealFinder, operated by Flight Services.',
    url: 'https://www.flightsdealfinder.com',
    siteName: 'FlightsDealFinder',
    type: 'website',
  },
};

const phone =
  process.env.NEXT_PUBLIC_BUSINESS_PHONE || '+18773697074';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Script id="gtm-datalayer-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>

        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PFGF97RF"
          strategy="afterInteractive"
        />

        <SiteHeader />
        <FlightSearch />

        <main>{children}</main>

        <footer className="site-footer">
          <div className="footer-grid">

            <div className="footer-about">
              <Link className="footer-brand" href="/">
                <Image
                  src="/flightdealfinder-logo.png"
                  alt="FlightsDealFinder"
                  width={278}
                  height={92}
                />
              </Link>

              <p
                style={{
                  fontSize: '14px',
                  color: '#94b5cf',
                  marginTop: '4px',
                  marginBottom: '16px',
                  fontWeight: 500,
                }}
              >
                Operated by Flight Services
              </p>

              <p>
                Discover new places. Explore flight options.
                Plan your next journey with confidence.
              </p>

              <div className="business-address">
                <b>BUSINESS ADDRESS</b>

                <span
                  style={{
                    fontWeight: 600,
                    color: '#ffffff',
                  }}
                >
                  Flight Services
                </span>

                <span>7900 N Stadium Dr, Unit 256</span>

                <span>
                  Houston, TX 77030, United States
                </span>
              </div>

              {phone && (
                <div className="footer-call">
                  <span>TRAVEL ASSISTANCE</span>

                  <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>
                    {phone}
                  </a>
                </div>
              )}
            </div>

            <div className="footer-col">
              <b>Explore flight deals</b>

              <Link href="/deals">
                All Flight Deals
              </Link>

              <Link href="/deals/domestic-flights">
                Domestic Flights
              </Link>

              <Link href="/deals/international-flights">
                International Flights
              </Link>

              <Link href="/deals/business-class-flights">
                Business Class
              </Link>

              <Link href="/deals/cheap-flights-deals">
                Cheap Flights
              </Link>

              <Link href="/deals/round-trip-flights">
                Round Trip Flights
              </Link>
            </div>

            <div className="footer-col">
              <b>International destinations</b>

              {[
                ['London', 'london'],
                ['Paris', 'paris'],
                ['Rome', 'rome'],
                ['Dubai', 'dubai'],
                ['Istanbul', 'istanbul'],
                ['Tokyo', 'tokyo'],
              ].map(([n, s]) => (
                <Link key={s} href={`/destinations/${s}`}>
                  {n}
                </Link>
              ))}
            </div>

            <div className="footer-col">
              <b>Discover the United States</b>

              {[
                ['New York City', 'new-york-city'],
                ['Los Angeles', 'los-angeles'],
                ['Las Vegas', 'las-vegas'],
                ['San Francisco', 'san-francisco'],
                ['Miami', 'miami'],
                ['Orlando', 'orlando'],
              ].map(([n, s]) => (
                <Link key={s} href={`/destinations/${s}`}>
                  {n}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-bottom">
            <div className="policy-links">
              <Link href="/privacy-policy">
                Privacy Policy
              </Link>

              <Link href="/terms">
                Terms & Conditions
              </Link>

              <Link href="/cancellation-refund">
                Cancellation & Refund
              </Link>

              <Link href="/cookie-policy">
                Cookie Policy
              </Link>

              <Link href="/disclaimer">
                Disclaimer
              </Link>

              <Link href="/advertisement-disclosure">
                Advertisement Disclosure
              </Link>
            </div>

            <span>
              © {new Date().getFullYear()} FlightsDealFinder.
              Operated by Flight Services. All rights reserved.
            </span>
          </div>

          <EngagementWidgets />
        </footer>
      </body>
    </html>
  );
}