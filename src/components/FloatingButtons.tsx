import { MessageCircle, Phone } from "lucide-react";

const FloatingButtons = () => {
  return (
    <>
      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/919837099547"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform pulse-ring"
        style={{ background: '#25D366' }}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6 text-white" />
      </a>

      {/* Mobile Call button */}
      <a
        href="tel:+919837099547"
        className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform lg:hidden bg-secondary"
         aria-label="Call Now"
      >
        <Phone className="h-6 w-6 text-white" />
      </a>
    </>
  );
};

export default FloatingButtons;
