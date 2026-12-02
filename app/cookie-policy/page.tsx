import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | FlightsDealFinder",
  description:
    "Learn how Flight Services uses cookies and similar technologies on www.flightsdealfinder.com.",
};

export default function CookiePolicy() {
  return (
    <section className="inner-page">
      <span className="eyebrow">LEGAL INFORMATION</span>

      <h1>Cookie Policy</h1>

      <p className="updated">
        Last updated: December 2, 2026
      </p>

      <div className="prose">
        <p>
          FlightsDealFinder (www.flightsdealfinder.com) is
          operated by Flight Services. This Cookie Policy
          explains how we may use cookies and similar
          technologies to operate our website, improve user
          experience and support website functionality.
        </p>

        <h2>What Are Cookies?</h2>
        <p>
          Cookies are small text files stored on your device
          when you visit a website. They help websites remember
          preferences, maintain essential functionality and
          understand how visitors interact with website content.
        </p>

        <h2>Types of Cookies We May Use</h2>

        <h3>Essential Cookies</h3>
        <p>
          These cookies support essential website functions,
          security, navigation and basic website operations.
        </p>

        <h3>Functional Cookies</h3>
        <p>
          Functional cookies may help remember user
          preferences, settings and travel search selections
          to provide a more convenient browsing experience.
        </p>

        <h3>Analytics Cookies</h3>
        <p>
          Where enabled, analytics cookies may help Flight
          Services understand website traffic, visitor
          interactions and website performance to improve
          our services.
        </p>

        <h3>Advertising and Marketing Cookies</h3>
        <p>
          Where enabled, advertising cookies and similar
          technologies may be used to measure advertising
          campaigns, track conversions and deliver relevant
          advertisements based on user preferences and
          applicable consent requirements.
        </p>

        <h2>How We Use Cookies</h2>
        <p>
          Flight Services may use cookies for the following
          purposes:
        </p>

        <ul>
          <li>Maintain website functionality and security.</li>
          <li>Remember user preferences and settings.</li>
          <li>Improve website performance and usability.</li>
          <li>Understand visitor behaviour and website traffic.</li>
          <li>Measure advertising and marketing performance.</li>
          <li>Prevent fraudulent and unauthorized activities.</li>
        </ul>

        <h2>Third-Party Cookies</h2>
        <p>
          FlightsDealFinder may use third-party services,
          including analytics providers, advertising networks
          and travel-related service providers. These providers
          may use cookies and similar technologies subject to
          their respective privacy and cookie policies.
        </p>

        <h2>Cookie Consent</h2>
        <p>
          Where required by applicable law, Flight Services
          will obtain user consent before enabling
          non-essential cookies. Users may accept, reject or
          manage their cookie preferences through available
          consent controls.
        </p>

        <h2>Managing Your Cookie Preferences</h2>
        <p>
          You can manage, disable or delete cookies through
          your browser settings. Please note that disabling
          certain cookies may affect website functionality
          and the availability of some features.
        </p>

        <h2>Cookie Retention</h2>
        <p>
          Some cookies may remain on your device only during
          your browsing session, while others may remain
          for a specified period or until manually deleted.
          Retention periods depend on the purpose and
          configuration of each cookie.
        </p>

        <h2>Privacy Policy</h2>
        <p>
          For additional information about how Flight Services
          handles and protects personal information, please
          review our{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>

        <h2>Changes to This Cookie Policy</h2>
        <p>
          Flight Services may update this Cookie Policy from
          time to time to reflect changes in website
          functionality, technologies, services or applicable
          requirements. Updated versions will be published
          on this page.
        </p>

        <h2>Contact Us</h2>
        <p>
          For questions or concerns regarding this Cookie
          Policy or the use of cookies on FlightsDealFinder,
          please contact Flight Services through our
          Contact Us page.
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