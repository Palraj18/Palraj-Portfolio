/**
 * Technical skills separated by priority tier (primary / secondary)
 * and organized by engineering domain.
 * Note: Intentionally omits fabricated proficiency percentages or years of experience.
 */
export const skillDomains = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Accessible interfaces, component architecture, and responsive styling.',
    skills: [
      { name: 'JavaScript', tier: 'primary', iconKey: 'javascript' },
      { name: 'React.js', tier: 'primary', iconKey: 'react' },
      { name: 'HTML', tier: 'primary', iconKey: 'html' },
      { name: 'CSS', tier: 'primary', iconKey: 'css' },
      { name: 'Tailwind CSS', tier: 'secondary', iconKey: 'tailwind' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Server-side logic, API architecture, and object-oriented fundamentals.',
    skills: [
      { name: 'Node.js', tier: 'secondary', iconKey: 'nodejs' },
      { name: 'Express.js', tier: 'secondary', iconKey: 'express' },
      { name: 'RESTful APIs', tier: 'secondary', iconKey: 'api' },
      { name: 'Java', tier: 'secondary', iconKey: 'java' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    description: 'Document and relational data modeling for web applications.',
    skills: [
      { name: 'MongoDB', tier: 'primary', iconKey: 'mongodb' },
      { name: 'MySQL', tier: 'primary', iconKey: 'mysql' },
    ],
  },
  {
    id: 'tools',
    label: 'Development Tools',
    description: 'Version control, collaborative workflows, and source management.',
    skills: [
      { name: 'Git', tier: 'primary', iconKey: 'git' },
      { name: 'GitHub', tier: 'primary', iconKey: 'github' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & Infrastructure',
    description: 'Containerized local setups and managed backend storage/auth services.',
    skills: [
      { name: 'Docker', tier: 'secondary', iconKey: 'docker' },
      { name: 'Supabase', tier: 'secondary', iconKey: 'supabase' },
    ],
  },
];

export const primarySkillsList = skillDomains.flatMap((domain) =>
  domain.skills.filter((s) => s.tier === 'primary').map((s) => ({ ...s, domain: domain.label }))
);

export const secondarySkillsList = skillDomains.flatMap((domain) =>
  domain.skills.filter((s) => s.tier === 'secondary').map((s) => ({ ...s, domain: domain.label }))
);
