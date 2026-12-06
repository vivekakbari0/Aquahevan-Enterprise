import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import BuyerEnquiryForm from './BuyerEnquiryForm';

export default function InquiryModal({ initialData, opener, onClose }) {
  const dialogRef = useRef(null);
  const [confirmed, setConfirmed] = useState(false);
  const showConfirmation = useCallback(() => setConfirmed(true), []);

  useLayoutEffect(() => {
    if (confirmed) dialogRef.current.scrollTop = 0;
  }, [confirmed]);
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    dialog.querySelector('button').focus({ preventScroll: true });

    return () => {
      dialog.close();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [opener]);

  function containTab(event) {
    if (event.key !== 'Tab') return;
    const controls = [...event.currentTarget.querySelectorAll('button:not(:disabled), a[href], input:not([hidden]):not(:disabled), textarea:not(:disabled), select:not(:disabled)')]
      .filter((control) => control.getClientRects().length);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={confirmed ? 'buyer-dialog buyer-dialog-confirmed' : 'buyer-dialog'}
      aria-labelledby={confirmed ? 'inquiry-success-title' : 'inquiry-dialog-title'}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={containTab}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
      }}
    >
      <header className="buyer-dialog-header">
        <div><p className="buyer-kicker">Aquahevan Enterprise</p>{!confirmed && <h2 id="inquiry-dialog-title">Connect with Aquahevan</h2>}</div>
        <button type="button" onClick={onClose} aria-label="Close"><X size={22} aria-hidden="true" /></button>
      </header>
      <BuyerEnquiryForm initialData={initialData} onClose={onClose} onSuccess={showConfirmation} successTitleId="inquiry-success-title" />
    </dialog>
  );
}
