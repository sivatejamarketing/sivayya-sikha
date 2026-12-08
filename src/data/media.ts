export const BRAND = {
  name: 'ALA',
  fullTitle: 'ALA – Sculpture Artist',
  tagline: 'The Art of Sculpture – Crafting Timeless Masterpieces.',
  heroHeading: 'THE ART OF SCULPTURE',
  heroSubtitle: 'Transforming Stone, Metal & Imagination Into Timeless Art.',
  phoneDisplay: '+91 79890 57006',
  phoneHref: 'tel:+917989057006',
  whatsappNumber: '917989057006',
  emailPlaceholder: 'studio@ala-sculptures.example',
  addressPlaceholder: 'ALA Sculpture Atelier, Studio District — [Editable Studio Address Placeholder]',
  hoursPlaceholder: 'By Private Appointment · Monday to Saturday, 10:00 – 18:30',
} as const;

export const STUDIO_MEDIA = {
  heroGallery: '/src/assets/images/hero_sculpture_atelier_1796741773972.jpg',
  marbleSerenity: '/src/assets/images/sculpture_marble_serenity_1796741775217.jpg',
  bronzeAscending: '/src/assets/images/sculpture_bronze_ascending_1796741775255.jpg',
  stoneMonolith: '/src/assets/images/sculpture_stone_monolith_1796741780378.jpg',
  traditionalHeritage: '/src/assets/images/sculpture_traditional_heritage_1796741780483.jpg',
  artistStudio: '/src/assets/images/artist_studio_carving_1796741781659.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanMessage = message.trim() || 'Hello ALA Studio, I would like to enquire about your sculpture works.';
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(cleanMessage)}`;
}
