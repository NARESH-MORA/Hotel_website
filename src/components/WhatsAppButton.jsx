import { MessageCircle } from "lucide-react";

const WHATSAPP = "919100258268";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

function WhatsAppButton() {
  return (
    <a
      className="floating-whatsapp"
      href={whatsappLink(
        "Hello, I would like to enquire about Hotel RR Residency."
      )}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Hotel RR Residency on WhatsApp"
    >
      <MessageCircle size={23} />
    </a>
  );
}

export default WhatsAppButton;
