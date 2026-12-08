import { STUDIO_MEDIA } from './media';

export interface ProjectWork {
  id: string;
  code: string;
  title: string;
  category: string;
  locationPlaceholder: string;
  yearPlaceholder: string;
  materials: string[];
  dimensions: string;
  summary: string;
  description: string;
  coverImage: string;
  gallery: {
    src: string;
    caption: string;
  }[];
  featured: boolean;
}

/**
 * Editable Portfolio / Completed Works Data
 * All project titles, locations, and descriptions are editable placeholders until actual commission records are supplied.
 */
export const PROJECTS: ProjectWork[] = [
  {
    id: 'private-atrium-monument',
    code: 'PRJ-01',
    title: 'Classical Rotunda Centerpiece Commission',
    category: 'Architectural Commission',
    locationPlaceholder: 'Private Residence Atrium (Sample Location)',
    yearPlaceholder: 'Editable Year',
    materials: ['Carved Limestone', 'Rough-Hewn Basalt Plinth', 'Concealed Architectural Anchoring'],
    dimensions: '245 × 115 × 88 cm',
    summary:
      'A monumental draped classical figure sculpted and installed as the quiet architectural anchor of a double-height stone gallery.',
    description:
      'Conceived in close coordination with architectural proportions and natural ceiling illumination, this commission illustrates how classical figurative carving transforms spatial rhythm. [Editable project overview — replace with verified project background and installation details.]',
    coverImage: STUDIO_MEDIA.heroGallery,
    gallery: [
      { src: STUDIO_MEDIA.heroGallery, caption: 'Fig. 1 — Full gallery elevation showing limestone figure against dark stone backdrop.' },
      { src: STUDIO_MEDIA.artistStudio, caption: 'Fig. 2 — Studio carving stage prior to final surface honing.' },
      { src: STUDIO_MEDIA.marbleSerenity, caption: 'Fig. 3 — Drapery light study under directional museum spots.' },
    ],
    featured: true,
  },
  {
    id: 'courtyard-stone-monolith',
    code: 'PRJ-02',
    title: 'Monolithic Stone Courtyard Installation',
    category: 'Landscape & Exterior',
    locationPlaceholder: 'Architectural Courtyard (Sample Location)',
    yearPlaceholder: 'Editable Year',
    materials: ['Natural Sandstone', 'Dark Basalt', 'Weather-Resistant Structural Base'],
    dimensions: '168 × 78 × 46 cm',
    summary:
      'Hand-fluted stone monolith with a sculpted central aperture positioned to frame shifting courtyard shadows across the day.',
    description:
      'Selected for its rich mineral grain and enduring outdoor resilience, this monolithic sculpture was hand-dressed to contrast raw quarry edges against a serene polished interior void. [Editable project overview.]',
    coverImage: STUDIO_MEDIA.stoneMonolith,
    gallery: [
      { src: STUDIO_MEDIA.stoneMonolith, caption: 'Fig. 1 — Front elevation revealing carved fluting and negative-space oval.' },
      { src: STUDIO_MEDIA.artistStudio, caption: 'Fig. 2 — Chisel and caliper preparation in the studio.' },
    ],
    featured: true,
  },
  {
    id: 'heritage-sanctuary-sculpture',
    code: 'PRJ-03',
    title: 'Traditional Heritage Sanctuary Piece',
    category: 'Traditional & Cultural',
    locationPlaceholder: 'Private Cultural Collection (Sample Location)',
    yearPlaceholder: 'Editable Year',
    materials: ['Lost-Wax Cast Bronze', 'Antique Temple Patina', 'Hand-Dressed Dark Granite'],
    dimensions: '134 × 48 × 42 cm',
    summary:
      'A reverent traditional bronze work executed with classical iconographic poise and intricate hand-chased surface ornament.',
    description:
      'Blending ancestral casting discipline with museum-grade presentation, this work pairs finely detailed bronze reliefs with a solid hand-cut granite plinth engineered for permanence. [Editable project overview.]',
    coverImage: STUDIO_MEDIA.traditionalHeritage,
    gallery: [
      { src: STUDIO_MEDIA.traditionalHeritage, caption: 'Fig. 1 — Completed sanctuary bronze under calibrated warm gallery lighting.' },
      { src: STUDIO_MEDIA.bronzeAscending, caption: 'Fig. 2 — Patina and antique gold highlight calibration study.' },
    ],
    featured: true,
  },
  {
    id: 'contemporary-bronze-foyer',
    code: 'PRJ-04',
    title: 'Sculptural Bronze Foyer Focal Work',
    category: 'Interior Fine Art',
    locationPlaceholder: 'Luxury Hospitality Lobby (Sample Location)',
    yearPlaceholder: 'Editable Year',
    materials: ['Cast Bronze', 'Hand-Burnished Gold Highlights', 'Natural Black Slate'],
    dimensions: '112 × 36 × 32 cm',
    summary:
      'A fluid contemporary bronze figure designed to introduce sculptural movement and warm metallic reflection to an understated stone foyer.',
    description:
      'Positioned beneath a dedicated architectural pin-spot, the hand-burnished bronze contours draw visitors inward while maintaining an effortless vertical poise. [Editable project overview.]',
    coverImage: STUDIO_MEDIA.bronzeAscending,
    gallery: [
      { src: STUDIO_MEDIA.bronzeAscending, caption: 'Fig. 1 — Completed bronze sculpture mounted on natural split slate.' },
      { src: STUDIO_MEDIA.marbleSerenity, caption: 'Fig. 2 — Companion gallery pairing study.' },
    ],
    featured: true,
  },
  {
    id: 'marble-gallery-edition',
    code: 'PRJ-05',
    title: 'White Marble Private Gallery Edition',
    category: 'Private Collection',
    locationPlaceholder: 'Private Art Residence (Sample Location)',
    yearPlaceholder: 'Editable Year',
    materials: ['Carrara White Marble', 'Honed Obsidian Pedestal'],
    dimensions: '142 × 44 × 38 cm',
    summary:
      'A luminous hand-carved marble sculpture celebrating delicate drapery folds and serene neoclassical geometry.',
    description:
      'Executed from block selection through final wax-free satin honing, this work demonstrates the luminous depth of natural marble when paired with low-glare museum illumination. [Editable project overview.]',
    coverImage: STUDIO_MEDIA.marbleSerenity,
    gallery: [
      { src: STUDIO_MEDIA.marbleSerenity, caption: 'Fig. 1 — Full-height catalog view of carved marble drapery.' },
      { src: STUDIO_MEDIA.artistStudio, caption: 'Fig. 2 — Fine finishing inside the ALA studio.' },
    ],
    featured: false,
  },
];
