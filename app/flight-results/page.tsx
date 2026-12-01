import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Flight Results | FlightDealFinder',
  description: 'Review your flight search details with FlightDealFinder.',
};

type SearchParams = {
  from?: string;
  to?: string;
  departure?: string;
  return?: string;
  tripType?: string;
  cabin?: string;
  travelers?: string;
};

function formatDate(value?: string) {
  if (!value) return 'Not selected';

  const date = new Date(`${value}T12:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function airportName(value?: string) {
  if (!value) return 'Not selected';
  return value;
}

export default async function FlightResults({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const from = params.from || '';
  const to = params.to || '';
  const departure = params.departure || '';
  const returnDate = params.return || '';

  const tripType =
    params.tripType === 'one-way' ? 'One way' : 'Round trip';

  const cabin = params.cabin || 'Economy';
  const travelers = params.travelers || '1';

  const modifyUrl = `/?${new URLSearchParams({
    from,
    to,
    departure,
    tripType: params.tripType || 'round-trip',
    cabin,
    travelers,
    ...(returnDate ? { return: returnDate } : {}),
  }).toString()}#flight-search`;

  return (
    <section className="results-page">
      <div className="results-container">

        {/* Page Heading */}
        <div className="results-title-row">
          <div>
            <span className="results-kicker">FLIGHT SEARCH</span>
            <h1>Flight results</h1>
          </div>

          <Link
            className="modify-search-btn"
            href={modifyUrl}
          >
            Modify search
          </Link>
        </div>

        {/* Search Summary */}
        <div className="results-summary">

          <div className="summary-item">
            <span>ROUTE</span>
            <strong>
              {airportName(from)} to {airportName(to)}
            </strong>
          </div>

          <div className="summary-item">
            <span>TRIP TYPE</span>
            <strong>{tripType}</strong>
          </div>

          <div className="summary-item">
            <span>DEPARTURE</span>
            <strong>{formatDate(departure)}</strong>
          </div>

          <div className="summary-item">
            <span>TRAVELERS · CABIN</span>
            <strong>
              {travelers}{' '}
              {Number(travelers) === 1 ? 'traveler' : 'travelers'}
              {' · '}
              {cabin}
            </strong>
          </div>

          {returnDate && params.tripType !== 'one-way' && (
            <div className="summary-item">
              <span>RETURN</span>
              <strong>{formatDate(returnDate)}</strong>
            </div>
          )}

        </div>

        {/* Results Layout */}
        <div className="results-layout">

          <div className="results-main">

            <div className="flight-options-heading">
              <strong>Flight options</strong>
              <span>Search options</span>
            </div>

            {/* Single Error Card */}
            <div className="flight-error-card">

              <div className="error-icon">!</div>

              <div className="error-content">
                <h2>Something went wrong</h2>

                <p>
                  We couldn't load flight schedules or fares for this
                  search. Call our travel team and they can help review
                  your route and options.
                </p>

                <div className="error-actions">
                  <a
                    className="results-call-btn"
                    href="tel:+18773697074"
                  >
                    Call +1 8773697074
                  </a>

                  <Link
                    className="try-again-btn"
                    href={modifyUrl}
                  >
                    Try again
                  </Link>
                </div>
              </div>

            </div>
          </div>

          {/* Help Card */}
          <aside className="results-help-card">
            <span>NEED HELP NOW?</span>

            <h2>Speak with a flight specialist</h2>

            <p>
              Have your route and travel dates ready when you call.
            </p>

            <a href="tel:+18773697074">
              +1 8773697074
            </a>
          </aside>

        </div>
      </div>
    </section>
  );
}