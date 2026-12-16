export interface ProcessStage {
  id: string
  number: string
  title: string
  label: string
  description: string
}

export const PROCESS_CONTENT = {
  eyebrow: '04 / HOW WE WORK',
  secondaryLabel: 'THE PROCESS',
  headlineLines: [
    { text: 'From first thought.', muted: false },
    { text: 'To final impact.', muted: true },
  ],
  intro:
    'Great work begins with the right questions. We bring clarity, creativity, and intention to every stage of the process.',
  stages: [
    {
      id: 'discover',
      number: '01',
      title: 'Discover',
      label: 'UNDERSTAND THE VISION',
      description:
        'We start by understanding your brand, audience, objectives, and the story you want to tell. Every creative decision begins with a clear purpose.',
    },
    {
      id: 'define',
      number: '02',
      title: 'Define',
      label: 'SHAPE THE DIRECTION',
      description:
        'We turn insights into a focused creative direction, bringing together strategy, concepts, visual language, and a clear plan for execution.',
    },
    {
      id: 'create',
      number: '03',
      title: 'Create',
      label: 'BRING IDEAS TO LIFE',
      description:
        'Through filmmaking, design, editing, and digital content creation, we transform ideas into thoughtful creative experiences.',
    },
    {
      id: 'deliver',
      number: '04',
      title: 'Deliver',
      label: 'MAKE EVERY DETAIL COUNT',
      description:
        'We refine, finalize, and prepare the work for its intended platforms, ensuring every detail supports the original vision.',
    },
  ] satisfies readonly ProcessStage[],
  closingStatement: 'Good ideas deserve great execution.',
  metadata: 'THOUGHT / DIRECTION / EXECUTION',
} as const
