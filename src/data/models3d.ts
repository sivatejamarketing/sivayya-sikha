export type ProceduralModelType =
  | 'marble-torso'
  | 'bronze-flame'
  | 'stone-monolith'
  | 'heritage-chalice';

export interface Model3DConfig {
  id: string;
  title: string;
  subtitle: string;
  materialLabel: string;
  dimensions: string;
  description: string;
  proceduralType: ProceduralModelType;
  /**
   * Easy GLB / GLTF Configuration:
   * Place your .glb file inside /public/models/ (for example '/models/sculpture-01.glb')
   * and set glbUrl below. When glbUrl is empty, the gallery displays the clearly labelled
   * interactive 3D sample sculpture study built in Three.js.
   */
  glbUrl?: string;
  isSampleModel: boolean;
  defaultCameraPos: [number, number, number];
}

export const MODELS_3D: Model3DConfig[] = [
  {
    id: 'marble-torso',
    title: 'Veil of Quietude',
    subtitle: 'Sample 3D Study · Carrara Marble',
    materialLabel: 'Veined Carrara Marble & Basalt Plinth',
    dimensions: '142 × 44 × 38 cm',
    description:
      'Interactive 3D sample sculpture featuring a classical sculpted marble vessel-torso silhouette, stepped basalt plinth, and antique brass mounting ring.',
    proceduralType: 'marble-torso',
    glbUrl: '',
    isSampleModel: true,
    defaultCameraPos: [0, 1.35, 3.8],
  },
  {
    id: 'bronze-flame',
    title: 'Ascending Flame',
    subtitle: 'Sample 3D Study · Cast Bronze & Gold',
    materialLabel: 'Burnished Patinated Bronze & Antique Gold',
    dimensions: '112 × 36 × 32 cm',
    description:
      'Interactive 3D sample sculpture formed from intertwined ascending cast-bronze ribbons with brushed antique gold accents over a slate gallery pedestal.',
    proceduralType: 'bronze-flame',
    glbUrl: '',
    isSampleModel: true,
    defaultCameraPos: [0.4, 1.4, 3.7],
  },
  {
    id: 'stone-monolith',
    title: 'Monolith of the Void',
    subtitle: 'Sample 3D Study · Carved Basalt & Sandstone',
    materialLabel: 'Fluted Sandstone, Dark Basalt & Brass Collar',
    dimensions: '168 × 78 × 46 cm',
    description:
      'Interactive 3D sample sculpture showcasing architectural stone fluting, a sculpted elliptical aperture, and layered basalt gallery footing.',
    proceduralType: 'stone-monolith',
    glbUrl: '',
    isSampleModel: true,
    defaultCameraPos: [0.6, 1.3, 4.1],
  },
  {
    id: 'heritage-chalice',
    title: 'Sanctum Lotus Pillar',
    subtitle: 'Sample 3D Study · Traditional Temple Bronze',
    materialLabel: 'Aged Temple Bronze, Gilded Rings & Granite Base',
    dimensions: '134 × 48 × 42 cm',
    description:
      'Interactive 3D sample sculpture inspired by classical temple proportions with radial lotus petal geometry, gilded collars, and a solid granite plinth.',
    proceduralType: 'heritage-chalice',
    glbUrl: '',
    isSampleModel: true,
    defaultCameraPos: [0, 1.45, 3.9],
  },
];
