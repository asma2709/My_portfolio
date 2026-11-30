export type UniverseZoneId = 'island' | 'about' | 'city' | 'galaxy' | 'museum';

export type ZoneConfig = {
  id: UniverseZoneId;
  label: string;
  shortLabel: string;
  subtitle: string;
  color: string;
  position: [number, number, number];
  spawnPosition: [number, number, number];
  spawnHeading: number;
  radius: number;
};

export const ISLAND_RADIUS = 34;

export const UNIVERSE_ZONES: ZoneConfig[] = [
  {
    id: 'island',
    label: 'ASMA Island',
    shortLabel: 'Hub',
    subtitle: 'Central Plaza · Drive with WASD or Arrows',
    color: '#a855f7',
    position: [0, 0, 0],
    spawnPosition: [0, 0, 2],
    spawnHeading: 0,
    radius: 5.5,
  },
  {
    id: 'about',
    label: 'About Universe',
    shortLabel: 'About',
    subtitle: 'Profile, Education & Command Desk',
    color: '#22d3ee',
    position: [0, 0, -23],
    spawnPosition: [0, 0, -19.5],
    spawnHeading: 0,
    radius: 5.2,
  },
  {
    id: 'city',
    label: 'Code City',
    shortLabel: 'Code City',
    subtitle: 'Projects & Technical Skills',
    color: '#a855f7',
    position: [23, 0, 0],
    spawnPosition: [19.5, 0, 0],
    spawnHeading: -Math.PI / 2,
    radius: 5.2,
  },
  {
    id: 'galaxy',
    label: 'AI Galaxy',
    shortLabel: 'AI Galaxy',
    subtitle: 'AI / ML & Deep Learning Stack',
    color: '#d946ef',
    position: [0, 0, 23],
    spawnPosition: [0, 0, 19.5],
    spawnHeading: Math.PI,
    radius: 5.2,
  },
  {
    id: 'museum',
    label: 'Achievement Museum',
    shortLabel: 'Museum',
    subtitle: 'Awards, Certifications & Contact',
    color: '#22d3ee',
    position: [-23, 0, 0],
    spawnPosition: [-19.5, 0, 0],
    spawnHeading: Math.PI / 2,
    radius: 5.2,
  },
];

export type VehicleInput = {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  boost: boolean;
};

export type TeleportRequest = {
  position: [number, number, number];
  heading: number;
  nonce: number;
};

export const CODE_CITY_BUILDING_POSITIONS: [number, number, number][] = [
  [28.8, 0, 0],
  [27.2, 0, -4.6],
  [24.0, 0, -6.2],
  [21.0, 0, -7.2],
  [27.2, 0, 4.6],
  [24.0, 0, 6.2],
  [21.0, 0, 7.2],
];

export const CODE_CITY_SKILL_POSITIONS: [number, number, number][] = [
  [18.2, 0, -10.5],
  [22.2, 0, -10.5],
  [26.2, 0, -9.2],
  [18.2, 0, 10.5],
  [22.2, 0, 10.5],
  [26.2, 0, 9.2],
];

export const CODE_CITY_OBSTACLES: [number, number, number][] = [
  ...CODE_CITY_BUILDING_POSITIONS.map(
    (p) => [p[0], p[2], 1.95] as [number, number, number]
  ),
  ...CODE_CITY_SKILL_POSITIONS.map(
    (p) => [p[0], p[2], 1.35] as [number, number, number]
  ),
];

export type GalaxyPlanetConfig = {
  id: string;
  label: string;
  position: [number, number, number];
  radius: number;
  color: string;
  ringColor?: string;
  targetId: 'skills' | 'projects';
  projectIndex?: number;
  skillGroupIndex?: number;
  orbitSpeed: number;
};

export const AI_GALAXY_CORE: [number, number, number] = [0, 3.5, 26.2];

export const AI_GALAXY_PLANETS: GalaxyPlanetConfig[] = [
  {
    id: 'ai-ml-core',
    label: 'AI & Machine Learning Core',
    position: AI_GALAXY_CORE,
    radius: 0.95,
    color: '#d946ef',
    ringColor: '#22d3ee',
    targetId: 'skills',
    skillGroupIndex: 1, // AI / ML
    orbitSpeed: 0.35,
  },
  {
    id: 'python-planet',
    label: 'Python · Core AI & ML Language',
    position: [-5.6, 2.8, 24.6],
    radius: 0.62,
    color: '#22d3ee',
    ringColor: '#a855f7',
    targetId: 'skills',
    skillGroupIndex: 0, // Programming Languages
    orbitSpeed: 0.5,
  },
  {
    id: 'tensorflow-planet',
    label: 'TensorFlow / Keras · Deep Learning (ALM)',
    position: [5.6, 3.0, 24.6],
    radius: 0.64,
    color: '#a855f7',
    ringColor: '#22d3ee',
    targetId: 'projects',
    projectIndex: 4, // ALM
    orbitSpeed: 0.45,
  },
  {
    id: 'lstm-planet',
    label: 'LSTM · UrbanSound8K Sequence Modeling',
    position: [-4.2, 4.0, 28.8],
    radius: 0.56,
    color: '#818cf8',
    targetId: 'projects',
    projectIndex: 4, // ALM
    orbitSpeed: 0.6,
  },
  {
    id: 'audio-ai-planet',
    label: 'Audio AI · Librosa, MFCC & Mel-Spectrogram',
    position: [4.2, 3.9, 28.8],
    radius: 0.58,
    color: '#22d3ee',
    ringColor: '#d946ef',
    targetId: 'projects',
    projectIndex: 4, // ALM
    orbitSpeed: 0.55,
  },
  {
    id: 'applied-ai-planet',
    label: 'Applied AI/ML · MastiQ & Poultry Monitoring',
    position: [0, 4.9, 29.8],
    radius: 0.6,
    color: '#a855f7',
    ringColor: '#d946ef',
    targetId: 'projects',
    projectIndex: 0, // MastiQ
    orbitSpeed: 0.4,
  },
];

export const AI_GALAXY_OBSTACLES: [number, number, number][] = [
  [0, 26.2, 1.5], // Central Galaxy Projector Pedestal
];

export const MUSEUM_AWARD_POSITIONS: [number, number, number][] = [
  [-25.5, 0, -5.2],
  [-28.2, 0, -2.5],
  [-28.2, 0, 2.5],
  [-25.5, 0, 5.2],
];

export const MUSEUM_CERT_POSITIONS: [number, number, number][] = [
  [-22.2, 0, -8.2],
  [-26.5, 0, -8.2],
  [-26.5, 0, 8.2],
  [-22.2, 0, 8.2],
];

export const MUSEUM_KIOSK_POSITIONS: {
  contact: [number, number, number];
  resume: [number, number, number];
} = {
  contact: [-21.2, 0, -4.8],
  resume: [-21.2, 0, 4.8],
};

export const MUSEUM_OBSTACLES: [number, number, number][] = [
  ...MUSEUM_AWARD_POSITIONS.map((p) => [p[0], p[2], 1.45] as [number, number, number]),
  ...MUSEUM_CERT_POSITIONS.map((p) => [p[0], p[2], 1.35] as [number, number, number]),
  [MUSEUM_KIOSK_POSITIONS.contact[0], MUSEUM_KIOSK_POSITIONS.contact[2], 1.35],
  [MUSEUM_KIOSK_POSITIONS.resume[0], MUSEUM_KIOSK_POSITIONS.resume[2], 1.35],
];
