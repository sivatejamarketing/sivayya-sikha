import { STUDIO_MEDIA } from './media';

export type VideoCategory =
  | 'Sculpture Making'
  | 'Carving Process'
  | 'Artist Studio'
  | 'Finished Sculptures'
  | 'Behind The Scenes';

export const VIDEO_CATEGORIES: VideoCategory[] = [
  'Sculpture Making',
  'Carving Process',
  'Artist Studio',
  'Finished Sculptures',
  'Behind The Scenes',
];

export interface StudioVideoItem {
  id: string;
  title: string;
  category: VideoCategory;
  duration: string;
  durationSeconds: number;
  description: string;
  thumbnail: string;
  /**
   * Easy Video Configuration:
   * Paste a direct .mp4 / .webm / HLS stream URL here to play real video footage.
   * When left empty (''), the ALA Studio Film Player renders a smooth interactive
   * sample showcase reel with play/pause, timeline scrubbing, and fullscreen playback.
   */
  videoUrl: string;
  featured: boolean;
  reelCaption: string;
  accentTone: string;
}

export const STUDIO_VIDEOS: StudioVideoItem[] = [
  {
    id: 'from-raw-marble-to-form',
    title: 'From Raw Block to Quiet Form',
    category: 'Carving Process',
    duration: '01:45',
    durationSeconds: 105,
    description:
      'An intimate study of primary roughing, pointing calipers, and fine hand-chisel detailing on a white marble sculpture. [Sample video placeholder — replace videoUrl with studio footage.]',
    thumbnail: STUDIO_MEDIA.artistStudio,
    videoUrl: '',
    featured: true,
    reelCaption: 'Chapter I · Primary Stone Roughing & Fine Chisel Rhythm',
    accentTone: '#B69A70',
  },
  {
    id: 'patina-and-molten-bronze',
    title: 'Bronze Patination & Antique Gold Burnishing',
    category: 'Sculpture Making',
    duration: '02:10',
    durationSeconds: 130,
    description:
      'Following the foundry finishing process as dark bronze surfaces are heated, patinated, and selectively burnished to warm gold. [Sample video placeholder.]',
    thumbnail: STUDIO_MEDIA.bronzeAscending,
    videoUrl: '',
    featured: true,
    reelCaption: 'Chapter II · Lost-Wax Casting & Hand-Applied Patina',
    accentTone: '#CBB38C',
  },
  {
    id: 'morning-light-in-the-atelier',
    title: 'Morning Light Inside the ALA Atelier',
    category: 'Artist Studio',
    duration: '01:30',
    durationSeconds: 90,
    description:
      'A quiet walkthrough of workbenches, forged carving irons, maquettes, and works-in-progress under skylight illumination. [Sample video placeholder.]',
    thumbnail: STUDIO_MEDIA.heroGallery,
    videoUrl: '',
    featured: true,
    reelCaption: 'Chapter III · Inside the Sculpture Workshop',
    accentTone: '#B69A70',
  },
  {
    id: 'veil-of-quietude-gallery-study',
    title: 'Veil of Quietude — Light & Shadow Study',
    category: 'Finished Sculptures',
    duration: '01:15',
    durationSeconds: 75,
    description:
      'Slow 360-degree gallery lighting reveal examining translucent marble drapery and sculpted depth under museum spots. [Sample video placeholder.]',
    thumbnail: STUDIO_MEDIA.marbleSerenity,
    videoUrl: '',
    featured: false,
    reelCaption: 'Chapter IV · Finished Masterpiece Gallery Illumination',
    accentTone: '#F2EEE5',
  },
  {
    id: 'carving-the-monolith-void',
    title: 'Hollowing the Monolith — Behind the Scenes',
    category: 'Behind The Scenes',
    duration: '02:35',
    durationSeconds: 155,
    description:
      'Behind-the-scenes documentation of structural planning, stone rigging, and carving the central aperture of a monolithic stone piece. [Sample video placeholder.]',
    thumbnail: STUDIO_MEDIA.stoneMonolith,
    videoUrl: '',
    featured: false,
    reelCaption: 'Chapter V · Quarry Selection & Monolith Carving',
    accentTone: '#B69A70',
  },
  {
    id: 'heritage-relief-chasing',
    title: 'Precision Chasing in Traditional Relief',
    category: 'Sculpture Making',
    duration: '01:55',
    durationSeconds: 115,
    description:
      'Close-up craftsmanship study highlighting traditional chasing tools, sacred geometry guidelines, and surface refinement. [Sample video placeholder.]',
    thumbnail: STUDIO_MEDIA.traditionalHeritage,
    videoUrl: '',
    featured: false,
    reelCaption: 'Chapter VI · Classical Filigree & Heritage Detailing',
    accentTone: '#CBB38C',
  },
];
