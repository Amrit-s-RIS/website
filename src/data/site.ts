// Everything a teammate is likely to edit lives in this file.

export const site = {
  name: 'Maelstrom Robotics',
  short: 'Maelstrom',
  school: 'The Quarry Lane School',
  season: 'Season 1 · 2027',
  // Fill these in before going live. Empty values hide the matching links.
  contactEmail: '',
  instagram: '', // e.g. 'https://www.instagram.com/maelstromrobotics'
  github: '',
  mateUrl: 'https://materovcompetition.org/2027',
};

// Photos: drop a file in public/photos/ and put its path here (e.g. '/photos/build-night.jpg').
// Any slot left empty simply doesn't render.
export const photos = {
  team: '',
  rov: '',
  float: '',
};

// Generic, AI-generated atmosphere images (no robots, no people). Swap for real team photos when you have them.
export const scenes = {
  surface: '/photos/surface.webp',
  seagrass: '/photos/seagrass.webp',
  pool: '/photos/pool.webp',
};

export const nav = [
  { label: 'Team', href: '/team/' },
  { label: 'Robot', href: '/robot/' },
  { label: 'Build Log', href: '/log/' },
  { label: 'Sponsors', href: '/sponsors/' },
];

export const subteams = [
  {
    name: 'Software',
    line: 'Pilot controls, cameras, and the code that lets our robots see and act on their own.',
    does: ['Topside control and camera views', 'Vision for species ID and docking', 'Float firmware and live data graphs'],
  },
  {
    name: 'Electrical',
    line: 'Power, wiring, and keeping everything dry at depth.',
    does: ['12 V power system and fusing', 'Tether and connectors', 'The float’s battery pack'],
  },
  {
    name: 'Hardware & Design',
    line: 'CAD, frame, thrusters, and the tools that grab, turn, and plug in underwater.',
    does: ['Frame and thruster layout in CAD', 'Gripper and mission tools', 'Waterproof enclosures'],
  },
  {
    name: 'Outreach',
    line: 'Sponsors, grants, our competition display, and getting the word out.',
    does: ['Sponsor and grant applications', 'Marketing display and spec sheet', 'Community events'],
  },
];

export const missions = [
  {
    name: 'Zone Defense',
    tag: 'Task 1',
    pitch: 'Defend the Pacific coast.',
    body: 'Restore a seagrass bed, trap invasive green crabs, and reconnect a seafloor observatory, all by remote control.',
  },
  {
    name: 'Zero-G Training Camp',
    tag: 'Task 2',
    pitch: 'The pool becomes orbit.',
    body: 'Swap a damaged solar panel, catch a dropped tool mid-fall, plot a hurricane, and dock a cargo payload, ideally on autopilot.',
  },
  {
    name: 'MATE Floats!',
    tag: 'Task 3',
    pitch: 'A second robot, no tether.',
    body: 'Our float dives by itself, holds 2 meters for 30 seconds, then reports temperature and light all the way back up.',
  },
];

export const roadmap = [
  { name: 'Design', when: 'Fall 2026', now: true },
  { name: 'Build', when: 'Winter 2026–27' },
  { name: 'Test', when: 'Early 2027' },
  { name: 'Regional', when: 'Spring 2027' },
  { name: 'Worlds', when: 'June 24–26, 2027 · Federal Way, WA' },
];

export const funding = [
  'Thrusters, enclosures, and cameras for our first ROV',
  'Sensors, batteries, and a radio for the float',
  'Materials for practice mission props',
  'Competition entry, and travel if we qualify for Worlds',
];

export const sponsorGets = [
  'Your logo on the robot and our competition display',
  'Recognition in our technical documentation',
  'Build log updates all season',
];
