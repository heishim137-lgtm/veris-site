export type ProjectStatus = 'live' | 'demonstration';

export interface Project {
  id: string;
  name: string;
  category: string;
  status: ProjectStatus;
  description: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'ola-alubarika',
    name: 'Ola Alubarika',
    category: 'Automotive battery & car service',
    status: 'live',
    description:
      'A live website for an automotive battery and car service business, built to present the brand online. It is one of VERIS’s previous projects, and you can visit the live site directly.',
    liveUrl: 'https://ola-alubarika-websit-gz9c.bolt.host',
  },
  {
    id: 'lagos-luxe-apartments',
    name: 'Lagos Luxe Apartments',
    category: 'Real estate',
    status: 'demonstration',
    description:
      'A portfolio demonstration of a website for a real estate business, showing how VERIS approaches property presentation online.',
  },
  {
    id: 'lead-forge-automotive',
    name: 'Lead Forge Automotive',
    category: 'Automotive business',
    status: 'demonstration',
    description:
      'A portfolio demonstration of a website for an automotive business, showing how VERIS approaches lead-focused business presentation.',
  },
];
