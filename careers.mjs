// Career catalog for the Brillio AI Connect demo, served to the chat as an MCP tool.

export const CAREERS = [
  { title: 'Software Developer', interests: ['technology', 'problem-solving'], studyYears: 3, africaOutlook: 'Strong demand in fintech, telecoms and startups', aiOutlook: 'AI assists coding, product thinking stays human' },
  { title: 'Data Analyst', interests: ['technology', 'numbers'], studyYears: 3, africaOutlook: 'Growing in banks, NGOs and e-commerce', aiOutlook: 'AI automates reports, interpretation stays human' },
  { title: 'Nurse', interests: ['health', 'helping-people'], studyYears: 3, africaOutlook: 'High need in hospitals and community health', aiOutlook: 'Low automation risk, care is human' },
  { title: 'Teacher', interests: ['education', 'helping-people'], studyYears: 3, africaOutlook: 'Constant need, digital skills are a plus', aiOutlook: 'AI supports lessons, mentoring stays human' },
  { title: 'Agronomist', interests: ['agriculture', 'environment'], studyYears: 5, africaOutlook: 'Key role for food security and climate adaptation', aiOutlook: 'Sensors and AI help, field judgment stays human' },
  { title: 'Solar Technician', interests: ['energy', 'hands-on'], studyYears: 2, africaOutlook: 'Fast growth with off-grid solar', aiOutlook: 'Low automation risk, installation is hands-on' },
  { title: 'Digital Marketer', interests: ['business', 'creativity'], studyYears: 2, africaOutlook: 'Every SME needs online visibility', aiOutlook: 'AI generates content, strategy stays human' },
  { title: 'Accountant', interests: ['numbers', 'business'], studyYears: 3, africaOutlook: 'Needed by every company and NGO', aiOutlook: 'AI automates entries, advice stays human' },
];

export const INTERESTS = [...new Set(CAREERS.flatMap((c) => c.interests))].sort();
export const SEARCH_CAREERS = 'search_careers';

export const CAREER_TOOLS = [
  {
    name: SEARCH_CAREERS,
    description: 'Find careers for young people in Africa by interest and maximum years of study. With no arguments it lists every career.',
    inputSchema: {
      type: 'object',
      properties: {
        interest: { type: 'string', enum: INTERESTS, description: 'The interest the visitor mentions. Leave it out for any interest.' },
        maxStudyYears: { type: 'number', maximum: 5, description: 'The most years of study the visitor can do. Leave it out for any length.' },
      },
    },
    annotations: { readOnlyHint: true },
  },
];

export function searchCareers(args = {}) {
  const interest = typeof args.interest === 'string' ? args.interest.toLowerCase() : null;
  const max = Number.isFinite(Number(args.maxStudyYears)) && args.maxStudyYears != null ? Number(args.maxStudyYears) : Infinity;
  return { careers: CAREERS.filter((c) => (!interest || c.interests.includes(interest)) && c.studyYears <= max) };
}
