import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | FlightsDealFinder",
  description:
    "Learn how Flight Services collects, uses and protects personal information on www.flightsdealfinder.com.",
};

export default function Privacy() {
  return (
    <section className="inner-page container">
      <span className="kicker">LEGAL INFORMATION</span>

      <h1>Privacy Policy</h1>

      <p className="updated">
        Last updated: December 2, 2026
      </p>

      <div className="prose">

        <p>
          FlightsDealFinder (www.flightsdealfinder.com) is
          operated by Flight Services. This Privacy Policy
          explains how we may collect, use, process and
          protect your personal information when you visit
          our website or use our travel-related services.
        </p>

        <h2>Information We Collect</h2>
        <p>
          When you contact us or submit a travel enquiry,
          we may collect your name, email address, phone
          number, travel preferences and other information
          you voluntarily provide.
        </p>

        <h2>Flight Search Information</h2>
        <p>
          When using our flight search services, we may
          collect information such as departure and arrival
          destinations, travel dates, passenger counts,
          cabin preferences and search activity.
        </p>

        <h2>Automatically Collected Information</h2>
        <p>
          When you visit our website, certain technical
          information may be collected, including your
          IP address, browser type, device information,
          operating system and website activity.
        </p>

        <h2>How We Use Your Information</h2>
        <p>
          Flight Services may use your information to:
        </p>

        <ul>
          <li>Respond to travel enquiries.</li>
          <li>Provide flight and travel-related assistance.</li>
          <li>Improve website functionality and services.</li>
          <li>Communicate regarding your requests.</li>
          <li>Monitor website performance and security.</li>
          <li>Prevent fraud and unauthorized activities.</li>
          <li>Comply with applicable legal obligations.</li>
        </ul>

        <h2>Cookies and Analytics</h2>
        <p>
          FlightsDealFinder may use cookies and similar
          technologies to support website functionality,
          remember preferences, understand website traffic
          and improve user experience. Where required,
          consent will be obtained before using
          non-essential cookies.
        </p>

        <h2>Advertising and Marketing</h2>
        <p>
          Where enabled, we may use third-party advertising
          and analytics services to measure advertising
          performance and understand website interactions.
          Users may manage applicable cookie and advertising
          preferences through available consent controls
          and browser settings.
        </p>

        <h2>Third-Party Service Providers</h2>
        <p>
          We may share relevant information with airlines,
          travel partners, booking providers, technology
          providers and other service providers where
          necessary to respond to your requests, deliver
          services or comply with legal obligations.
        </p>

        <h2>Payment Information</h2>
        <p>
          Users should provide payment information only
          through expressly authorized and secure payment
          channels. Where payments are processed by
          third-party providers, their applicable privacy
          policies and security practices may also apply.
        </p>

        <h2>Data Retention</h2>
        <p>
          Flight Services retains personal information
          for as long as reasonably necessary to fulfil
          the purposes described in this Privacy Policy
          or as required by applicable legal and
          regulatory obligations.
        </p>

        <h2>Data Security</h2>
        <p>
          We use reasonable administrative, technical and
          organizational safeguards designed to protect
          personal information against unauthorized access,
          disclosure, alteration or misuse. However, no
          internet-based system can be guaranteed to be
          completely secure.
        </p>

        <h2>International Data Transfers</h2>
        <p>
          Where necessary to provide travel-related
          services, personal information may be processed
          in countries other than your country of
          residence, subject to applicable data protection
          requirements.
        </p>

        <h2>Your Privacy Rights</h2>
        <p>
          Depending on applicable law, you may have the
          right to access, correct, delete or request
          restrictions on the processing of your personal
          information. You may contact Flight Services
          through our Contact Us page to submit a
          privacy-related request.
        </p>

        <h2>Children's Privacy</h2>
        <p>
          This website is not directed towards children
          and is not intended to knowingly collect
          personal information directly from children
          without appropriate parental or guardian consent.
        </p>

        <h2>External Website Links</h2>
        <p>
          Our website may contain links to third-party
          websites. Flight Services is not responsible
          for the privacy practices or content of
          independently operated websites. Users should
          review their respective privacy policies.
        </p>

        <h2>Changes to This Privacy Policy</h2>
        <p>
          Flight Services may update this Privacy Policy
          from time to time to reflect changes in our
          services, technology or applicable requirements.
          Updated versions will be published on this page.
        </p>

        <h2>Contact Us</h2>
        <p>
          For questions, concerns or requests regarding
          this Privacy Policy or the handling of your
          personal information, please contact us through
          the Contact Us page.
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