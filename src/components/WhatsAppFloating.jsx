import { MessageSquare } from 'lucide-react';
import { companyInfo } from '../data/companyData';

export default function WhatsAppFloating() {
  return (
    <aside className="site-quick-contact" aria-label="Quick contact">
      <a
        href={companyInfo.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float-btn"
        aria-label="Chat on WhatsApp"
        id="floating-whatsapp-btn"
      >
        <MessageSquare size={20} aria-hidden="true" />
        <span>Chat on WhatsApp</span>
      </a>
    </aside>
  );
}
