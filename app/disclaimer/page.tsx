import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer | FlightsDealFinder",
  description:
    "Legal disclaimer for www.flightsdealfinder.com, operated by Flight Services.",
};

export default function Disclaimer() {
  return (
    <section className="inner-page container">
      <span className="kicker">LEGAL INFORMATION</span>

      <h1>Disclaimer</h1>

      <p className="updated">
        Last updated: December 2, 2026
      </p>

      <div className="prose">
        <p>
          FlightsDealFinder (www.flightsdealfinder.com) is
          operated by Flight Services. The information provided
          on this website is intended for general information
          and flight discovery purposes only. By accessing or
          using this website, you acknowledge this disclaimer.
        </p>

        <h2>Company Information</h2>
        <p>
          Flight Services operates FlightsDealFinder as a
          platform designed to help travellers explore flight
          options, compare travel information and access
          available travel-related services.
        </p>

        <h2>Airline Affiliation</h2>
        <p>
          Flight Services is an independent company and is
          not an airline. Unless expressly stated otherwise,
          we are not affiliated with, endorsed by or acting
          on behalf of any airline. All airline names, logos
          and trademarks remain the property of their
          respective owners.
        </p>

        <h2>Prices and Availability</h2>
        <p>
          Flight prices, schedules, seats, baggage allowances,
          taxes and availability are subject to change without
          notice. Displayed information may be delayed,
          estimated or supplied by third parties. Travellers
          should confirm the complete itinerary, applicable
          terms and final price before making a payment.
        </p>

        <h2>Third-Party Links</h2>
        <p>
          External website links are provided for convenience.
          Flight Services does not control and is not
          responsible for the content, security, policies,
          prices or services of independently operated
          third-party websites.
        </p>

        <h2>Affiliate Disclosure</h2>
        <p>
          FlightsDealFinder may participate in affiliate or
          referral programmes. Where applicable, Flight
          Services may earn a commission from qualifying
          purchases made through certain links, at no
          additional cost to the visitor. Applicable affiliate
          relationships will be disclosed.
        </p>

        <h2>No Professional Advice</h2>
        <p>
          Website content does not constitute legal,
          immigration, visa, medical or financial advice.
          Travellers are responsible for verifying entry
          requirements, travel documents, insurance and
          applicable government guidance.
        </p>

        <h2>Limitation of Liability</h2>
        <p>
          To the extent permitted by applicable law, Flight
          Services shall not be liable for losses arising
          from reliance on inaccurate third-party information,
          changes in flight schedules, third-party services
          or website interruptions. Nothing in this disclaimer
          limits any rights or liabilities that cannot legally
          be excluded.
        </p>

        <h2>Changes to This Disclaimer</h2>
        <p>
          Flight Services may update this disclaimer from
          time to time to reflect changes in its services,
          website operations or applicable requirements.
          Updated versions will be published on this page.
        </p>

        <h2>Contact Us</h2>
        <p>
          For questions regarding this disclaimer or the
          services offered through FlightsDealFinder, please
          contact Flight Services through our Contact Us page.
        </p>

        <p>
          <strong>Company Name:</strong> Flight Services
        </p>

        <p>
          <strong>Website:</strong>{" "}
          <a href="https://www.flightsdealfinder.com/">
            www.flightsdealfinder.com
          </a>
        </p>
      </div>
    </section>
  );
}