import { useCallback, useState } from 'react';

/**
 * useConsultingCheckout — starts the Stripe checkout for a formal-consulting rate.
 * POSTs the rate to /api/checkout/formal-consulting and redirects to the returned session URL.
 * Returns { activeRate, failed, openCheckout }: activeRate is the rate being opened ('' when idle),
 * failed is true after the last attempt errored (callers show COPY.consultants[lang].checkout.error).
 */
export default function useConsultingCheckout() {
  const [activeRate, setActiveRate] = useState('');
  const [failed, setFailed] = useState(false);

  const openCheckout = useCallback(async (rate) => {
    setFailed(false);
    setActiveRate(rate);

    try {
      const response = await fetch('/api/checkout/formal-consulting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rate }),
      });
      const payload = await response.json().catch(() => ({}));

      if (!response.ok || !payload.url) {
        throw new Error(payload.error || 'checkout_failed');
      }

      window.location.assign(payload.url);
    } catch (error) {
      console.error(error);
      setActiveRate('');
      setFailed(true);
    }
  }, []);

  return { activeRate, failed, openCheckout };
}
