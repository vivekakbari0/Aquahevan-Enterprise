import { useRef, useState } from 'react';
import { submitInquiry } from './inquiryService';

export function useInquiryForm(formData) {
  const locked = useRef(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (locked.current) return;
    locked.current = true;

    const botcheck = event.currentTarget.elements.namedItem('botcheck').checked;
    setLoading(true);
    setError('');

    let accepted = false;
    try {
      const result = await submitInquiry(formData, botcheck);
      accepted = result.success;
      if (accepted) setSubmitted(true);
      else setError(result.message);
    } catch {
      setError('We could not confirm email submission. Your details are still here, so you can send them on WhatsApp.');
    } finally {
      locked.current = accepted;
      setLoading(false);
    }
  }

  function resetSubmission() {
    locked.current = false;
    setSubmitted(false);
    setError('');
  }

  return { loading, submitted, error, handleSubmit, resetSubmission };
}
