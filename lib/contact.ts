// Satu tempat untuk semua info kontak & helper link WhatsApp.
export const CONTACT = {
  whatsapp: "6281316352112",
  whatsappDisplay: "+62 813 1635 2112",
  email: "pt.refer@outlook.com",
  city: "Jakarta, Indonesia",
};

export function whatsappLink(message: string): string {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject: string, body: string): string {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
