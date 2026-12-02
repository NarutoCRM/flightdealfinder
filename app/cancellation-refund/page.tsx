import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy | FlightsDealFinder",
  description:
    "Cancellation, flight changes and refund information for FlightsDealFinder, operated by Flight Services.",
};

export default function Refund() {
  return (
    <section className="inner-page container">
      <span className="kicker">BOOKING INFORMATION</span>

      <h1>Cancellation & Refund Policy</h1>

      <p className="updated">
        Last updated: December 2, 2026
      </p>

      <div className="prose">
        <p>
          FlightsDealFinder (www.flightsdealfinder.com) is
          operated by Flight Services. This Cancellation
          and Refund Policy provides information regarding
          flight cancellations, booking modifications,
          refund eligibility and applicable charges.
        </p>

        <h2>General Cancellation Policy</h2>
        <p>
          Flight cancellations are subject to the applicable
          airline fare rules, booking conditions and terms
          of the original ticket purchase. Cancellation
          eligibility and applicable charges may vary
          depending on the airline, fare type, destination
          and booking provider.
        </p>

        <h2>Refund Eligibility</h2>
        <p>
          Refund eligibility depends on the conditions of
          the purchased ticket and applicable laws.
          Certain discounted, promotional or restricted
          fares may be non-refundable, except where a
          refund is required by applicable law.
        </p>

        <h2>Cancellation and Service Charges</h2>
        <p>
          Airline cancellation penalties, fare differences
          and any applicable service charges may apply,
          subject to the original booking terms and
          applicable law. Any applicable charges should
          be communicated before a cancellation or
          modification is confirmed.
        </p>

        <h2>Flight Changes and Rescheduling</h2>
        <p>
          Requests to change travel dates, destinations,
          flight schedules or passenger information are
          subject to airline policies, seat availability
          and applicable fare differences or change fees.
        </p>

        <h2>Airline-Initiated Cancellations</h2>
        <p>
          If an airline cancels a flight or makes a
          significant schedule change, passengers may be
          eligible for alternative travel arrangements,
          travel credits or refunds, depending on the
          circumstances and applicable legal requirements.
          Nothing in this policy limits any mandatory
          passenger refund rights.
        </p>

        <h2>No-Show Policy</h2>
        <p>
          Passengers who fail to check in or board their
          scheduled flight may be considered a no-show.
          Refunds, credits or future travel eligibility
          in such cases are subject to the applicable
          airline fare rules and legal requirements.
        </p>

        <h2>Refund Processing</h2>
        <p>
          Eligible refunds are processed by the responsible
          airline, ticket issuer or booking provider.
          Refund processing times depend on the applicable
          legal requirements, payment method and provider
          procedures.
        </p>

        <h2>Refund Method</h2>
        <p>
          Where applicable, approved monetary refunds
          will generally be returned to the original
          payment method, unless another method is
          permitted by law and agreed to by the customer.
        </p>

        <h2>Third-Party Bookings</h2>
        <p>
          For reservations completed directly through
          airlines, travel agencies or external booking
          providers, cancellation and refund requests
          should be submitted to the responsible booking
          provider or ticket issuer.
        </p>

        <h2>Before Making a Booking</h2>
        <p>
          Customers are encouraged to review the following
          information before confirming a reservation:
        </p>

        <ul>
          <li>Ticket refund eligibility.</li>
          <li>Airline cancellation policies.</li>
          <li>Applicable cancellation and change charges.</li>
          <li>Passenger name correction restrictions.</li>
          <li>Baggage allowance and additional charges.</li>
          <li>No-show and rescheduling conditions.</li>
          <li>Total booking price and fare conditions.</li>
        </ul>

        <h2>How to Request a Cancellation or Refund</h2>
        <p>
          Customers requiring assistance with cancellations,
          flight modifications or refund enquiries may
          contact Flight Services through our Contact Us
          page. Please provide the booking reference,
          passenger name and relevant travel details
          to help identify the reservation.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          Flight Services may update this Cancellation
          and Refund Policy from time to time to reflect
          changes in its services, booking procedures or
          applicable requirements. Such updates do not
          override existing booking terms or mandatory
          customer rights.
        </p>

        <h2>Contact Us</h2>
        <p>
          For questions regarding cancellations, refunds
          or booking-related assistance, please contact
          Flight Services through our Contact Us page.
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