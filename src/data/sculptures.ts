import { STUDIO_MEDIA } from './media';

export type SculptureCategory =
  | 'Marble Sculptures'
  | 'Stone Sculptures'
  | 'Bronze Sculptures'
  | 'Traditional Sculptures'
  | 'Modern Sculptures'
  | 'Custom Sculptures';

export const SCULPTURE_CATEGORIES: SculptureCategory[] = [
  'Marble Sculptures',
  'Stone Sculptures',
  'Bronze Sculptures',
  'Traditional Sculptures',
  'Modern Sculptures',
  'Custom Sculptures',
];

export interface SculptureItem {
  id: string;
  accessionNumber: string;
  title: string;
  category: SculptureCategory;
  shortDescription: string;
  fullDescription: string;
  material: string;
  dimensions: string;
  weight: string;
  edition: string;
  year: string;
  finish: string;
  image: string;
  galleryImages: string[];
  featured: boolean;
  model3dId?: string;
}

/**
 * Editable Sculpture Collection Data
 * Replace placeholder copy, dimensions, and photographs with studio catalogue records as they become available.
 */
export const SCULPTURES: SculptureItem[] = [
  {
    id: 'veil-of-quietude',
    accessionNumber: 'ALA-CAT-001',
    title: 'Veil of Quietude',
    category: 'Marble Sculptures',
    shortDescription:
      'Hand-carved Carrara marble figurative study celebrating classical drapery and luminous stillness.',
    fullDescription:
      'Carved from a single selected block of fine-grain white marble, Veil of Quietude explores the dialogue between disciplined classical proportion and minimalist serenity. Soft translucent folds gather light across the vertical axis before settling into a hand-honed obsidian plinth. [Editable artwork note — replace with final curatorial text.]',
    material: 'White Carrara Marble on Honed Basalt Plinth',
    dimensions: '142 × 44 × 38 cm',
    weight: '118 kg',
    edition: 'Unique Original (1 of 1)',
    year: 'Studio Catalogue Sample',
    finish: 'Hand-honed satin marble with raw chisel contrast',
    image: STUDIO_MEDIA.marbleSerenity,
    galleryImages: [STUDIO_MEDIA.marbleSerenity, STUDIO_MEDIA.artistStudio],
    featured: true,
    model3dId: 'marble-torso',
  },
  {
    id: 'ascending-flame',
    accessionNumber: 'ALA-CAT-002',
    title: 'Ascending Flame',
    category: 'Bronze Sculptures',
    shortDescription:
      'Lost-wax cast bronze silhouette finished with hand-burnished antique gold highlights.',
    fullDescription:
      'Cast through traditional lost-wax foundry methods, Ascending Flame captures upward kinetic grace in molten bronze. Deep espresso-brown patina settles inside the sculptural recesses while hand-burnished antique gold ridges trace the rising contour under gallery spotlighting. [Editable artwork note.]',
    material: 'Lost-Wax Cast Bronze on Natural Black Slate',
    dimensions: '112 × 36 × 32 cm',
    weight: '42 kg',
    edition: 'Limited Foundry Edition (Placeholder)',
    year: 'Studio Catalogue Sample',
    finish: 'Dark oxidized bronze patina with burnished gold accents',
    image: STUDIO_MEDIA.bronzeAscending,
    galleryImages: [STUDIO_MEDIA.bronzeAscending, STUDIO_MEDIA.heroGallery],
    featured: true,
    model3dId: 'bronze-flame',
  },
  {
    id: 'monolith-of-the-void',
    accessionNumber: 'ALA-CAT-003',
    title: 'Monolith of the Void',
    category: 'Stone Sculptures',
    shortDescription:
      'Architectural basalt and sandstone monolith featuring rhythmic fluting and a carved central aperture.',
    fullDescription:
      'Monolith of the Void balances raw quarry mass against calibrated architectural geometry. Deep hand-cut vertical channels frame an elliptical negative space that shifts with changing daylight, inviting viewers to experience stone as both shelter and threshold. [Editable artwork note.]',
    material: 'Carved Sandstone & Dark Basalt',
    dimensions: '168 × 78 × 46 cm',
    weight: '340 kg',
    edition: 'Unique Original (1 of 1)',
    year: 'Studio Catalogue Sample',
    finish: 'Split-face exterior with smooth sanded interior aperture',
    image: STUDIO_MEDIA.stoneMonolith,
    galleryImages: [STUDIO_MEDIA.stoneMonolith, STUDIO_MEDIA.artistStudio],
    featured: true,
    model3dId: 'stone-monolith',
  },
  {
    id: 'sanctum-guardian',
    accessionNumber: 'ALA-CAT-004',
    title: 'Sanctum Guardian',
    category: 'Traditional Sculptures',
    shortDescription:
      'Intricate classical heritage figure honoring centuries-old temple iconography and filigree metalwork.',
    fullDescription:
      'Grounded in classical sculptural grammar, Sanctum Guardian exemplifies patient hand-chasing and devotional proportion. Every ornamental garment fold and lotus motif is refined by hand before resting upon a hand-dressed monolithic granite pedestal. [Editable artwork note.]',
    material: 'Patinated Cast Bronze & Carved Dark Granite Base',
    dimensions: '134 × 48 × 42 cm',
    weight: '96 kg',
    edition: 'Studio Heritage Piece (Placeholder)',
    year: 'Studio Catalogue Sample',
    finish: 'Antique temple patina with subtle gilded relief edges',
    image: STUDIO_MEDIA.traditionalHeritage,
    galleryImages: [STUDIO_MEDIA.traditionalHeritage, STUDIO_MEDIA.heroGallery],
    featured: true,
    model3dId: 'heritage-chalice',
  },
  {
    id: 'sentinel-of-athena',
    accessionNumber: 'ALA-CAT-005',
    title: 'Sentinel of the Rotunda',
    category: 'Custom Sculptures',
    shortDescription:
      'Monumental bespoke classical figure conceived for grand architectural atriums and private estates.',
    fullDescription:
      'Conceived as a site-specific monumental centerpiece, Sentinel of the Rotunda illustrates ALA’s capability for large-scale architectural commissions. Designed in close dialogue with interior architects, the work commands deep gallery sightlines while preserving intimate surface delicacy. [Editable commission sample.]',
    material: 'Carved Limestone & Architectural Dark Stone Backing',
    dimensions: '245 × 115 × 88 cm (Custom Scale Available)',
    weight: '680 kg',
    edition: 'Bespoke Commission Study',
    year: 'Studio Catalogue Sample',
    finish: 'Warm aged limestone finish on rough-hewn basalt plinth',
    image: STUDIO_MEDIA.heroGallery,
    galleryImages: [STUDIO_MEDIA.heroGallery, STUDIO_MEDIA.marbleSerenity],
    featured: true,
    model3dId: 'marble-torso',
  },
  {
    id: 'equilibrium-study',
    accessionNumber: 'ALA-CAT-006',
    title: 'Equilibrium Study IV',
    category: 'Modern Sculptures',
    shortDescription:
      'Contemporary exploration of negative space, vertical poise, and tactile stone grain.',
    fullDescription:
      'Stripped to pure geometric poise, Equilibrium Study IV translates natural stone mass into a quiet contemporary presence. Created for modern architectural interiors and contemplative courtyard spaces, the sculpture pairs restrained curves with crisp shadow lines. [Editable artwork note.]',
    material: 'Honed Sandstone & Black Slate Base',
    dimensions: '126 × 58 × 36 cm',
    weight: '175 kg',
    edition: 'Unique Original (1 of 1)',
    year: 'Studio Catalogue Sample',
    finish: 'Matte hand-dressed mineral texture',
    image: STUDIO_MEDIA.stoneMonolith,
    galleryImages: [STUDIO_MEDIA.stoneMonolith, STUDIO_MEDIA.bronzeAscending],
    featured: true,
    model3dId: 'stone-monolith',
  },
];
