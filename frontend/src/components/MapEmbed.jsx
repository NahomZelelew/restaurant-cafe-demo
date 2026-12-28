export function MapEmbed() {
  // Google Maps embed for Bole, Addis Ababa
  // Gebeta House address: Bole, Addis Ababa
  const embedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3020.945171880992!2d36.3590242!3d9.0195388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164418b5a7a0b1b1%3A0x5f5a5a5a5a5a5a5a!2sBole%2C%20Addis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2s!5v1700000000000!5m2!1sen!2sen";

  return (
    <div className="aspect-video rounded-[24px] overflow-hidden shadow-lg">
      <iframe
        src={embedUrl}
        className="w-full h-full border-0"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Gebeta House location"
      />
    </div>
  );
}