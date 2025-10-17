export type Project = {
  title: string
  year: string
  role?: string
  summary: string
  images: string[]
  tags?: string[]
  kind: 'work' | 'research'
  links?: { label: string, url: string }[]
}

export const profile = {
  name: 'Hanna Park',
  statement: 'Hanna Park is a futurist and industrial designer who bridges strategic research and creative design, grounded in object design. She specializes in visualizing emerging future signals through tangible artefacts and speculative narratives that envision inclusive, sustainable futures, planting romantic seeds of possibility in the soil of uncertainty and sensing the world not just as it is, but as it could be.',
  location: 'SEOUL / LONDON',
  email: 'hannapoky@gmail.com',
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/hannapark_obj' },
    { label: 'LinkedIn', url: 'www.linkedin.com/in/hannapark0320' }
  ]
}

export const projects: Project[] = [
  {
    title: 'Project One',
    year: '2025',
    role: 'Designer',
    summary: 'Short summary goes here.',
    images: ['/images/work-1.jpg','/images/work-2.jpg'],
    tags: ['installation','material'],
    kind: 'work'
  },
  {
    title: 'Research Alpha',
    year: '2024',
    role: 'Researcher',
    summary: 'Short research summary goes here.',
    images: ['/images/research-1.jpg'],
    tags: ['research','prototype'],
    kind: 'research'
  }
]
