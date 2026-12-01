'use client';

import { useEffect, useState } from 'react';

const PHONE = '+1 (877) 369-7074';
const TEL = '+18773697074';

export default function EngagementWidgets() {
  const [popupOpen, setPopupOpen] = useState(false);
  const [cookieVisible, setCookieVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);

    // Check previously saved cookie consent
    const consent = localStorage.getItem('fdf-cookie-consent');

    if (!consent) {
      setCookieVisible(true);
    }

    // Show expert popup after 5 seconds
    const timer = window.setTimeout(() => {
      const dismissed = sessionStorage.getItem(
        'fdf-expert-popup-dismissed'
      );

      if (dismissed !== 'yes') {
        setPopupOpen(true);
      }
    }, 5000);

    return () => window.clearTimeout(timer);
  }, []);

  // Close expert popup
  const closePopup = () => {
    setPopupOpen(false);
    sessionStorage.setItem('fdf-expert-popup-dismissed', 'yes');
  };

  // Save cookie preference
  const saveCookieChoice = (choice: 'all' | 'essential') => {
    localStorage.setItem('fdf-cookie-consent', choice);
    setCookieVisible(false);
  };

  if (!ready) return null;

  return (
    <>
      {/* Floating call button */}
      {!popupOpen && (
        <a
          href={`tel:${TEL}`}
          className="fdf-floating-call"
          aria-label="Call FlightDealFinder"
        >
          <span className="fdf-floating-icon">☎</span>

          <span className="fdf-floating-text">
            <small>Talk to an Expert</small>
            <strong>{PHONE}</strong>
          </span>
        </a>
      )}

      {/* Travel expert popup */}
      {popupOpen && (
        <div
          className="fdf-expert-popup"
          role="dialog"
          aria-modal="false"
          aria-label="Talk to a Travel Expert"
        >
          <div className="fdf-popup-header">
            <span className="fdf-popup-phone-icon">☎</span>

            <div className="fdf-popup-heading">
              <small>Need Help With Your Trip?</small>
              <strong>Talk to a Travel Expert</strong>
            </div>

            <button
              type="button"
              className="fdf-popup-close"
              onClick={closePopup}
              aria-label="Close popup"
            >
              ×
            </button>
          </div>

          <div className="fdf-popup-body">
            <p>
              Get help finding the best flights and travel deals.
              Our travel experts are ready to assist you.
            </p>

            <a href={`tel:${TEL}`} className="fdf-popup-call">
              <span>☎</span>
              Call Now — {PHONE}
            </a>

            <div className="fdf-availability">
              <span className="fdf-availability-dot" />
              Travel assistance available
            </div>
          </div>
        </div>
      )}

      {/* Cookie consent banner */}
      {cookieVisible && (
        <div
          className="fdf-cookie-banner"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="fdf-cookie-copy">
            <strong>We value your privacy</strong>

            <p>
              We use essential cookies to operate this website.
              With your permission, we may also use optional cookies
              to improve your experience.
              {' '}
              <a href="/cookie-policy">Cookie Policy</a>
            </p>
          </div>

          <div className="fdf-cookie-actions">
            <button
              type="button"
              className="fdf-cookie-essential"
              onClick={() => saveCookieChoice('essential')}
            >
              Only Essential
            </button>

            <button
              type="button"
              className="fdf-cookie-accept"
              onClick={() => saveCookieChoice('all')}
            >
              Accept All
            </button>
          </div>
        </div>
      )}
    </>
  );
}