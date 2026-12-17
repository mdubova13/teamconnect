export interface Person { id: string; name: string; title: string; location: string; email: string; skills: string[] }
export interface Role { id: string; name: string; personId: string | null; share: number; skills: string[] }
export interface Team { id: string; name: string; department: string; description: string; leadId: string; roles: Role[] }
export type RequestStatus = 'pending' | 'approved' | 'rejected' | 'withdrawn'
interface RequestBase { id: string; teamId: string; authorId: string; status: RequestStatus; comment?: string }
export type ChangeRequest =
  | (RequestBase & { kind: 'assign'; roleId: string; personId: string; startDate: string })
  | (RequestBase & { kind: 'add-role'; roleName: string; share: number; skills: string[] })
type Generated = 'id' | 'authorId' | 'status' | 'comment'
export type NewRequest = Omit<Extract<ChangeRequest, { kind: 'assign' }>, Generated> | Omit<Extract<ChangeRequest, { kind: 'add-role' }>, Generated>

export const USERS = [
  { personId: 'p1', role: 'manager', label: 'Manager' },
  { personId: 'p2', role: 'hr', label: 'HR' },
] as const
export type User = (typeof USERS)[number]

export const DEPARTMENTS = ['Product', 'Technology', 'Operations'] as const

export const PEOPLE: Person[] = [
  { id: 'p1', name: 'Andrii Melnyk', title: 'Head of Product', location: 'Kyiv', email: 'andrii@teamconnect.app', skills: ['Strategy', 'Discovery'] },
  { id: 'p2', name: 'Olena Koval', title: 'HR Business Partner', location: 'Lviv', email: 'olena@teamconnect.app', skills: ['People analytics', 'Onboarding'] },
  { id: 'p3', name: 'Marta Boiko', title: 'Product Designer', location: 'Remote', email: 'marta@teamconnect.app', skills: ['Figma', 'UX research'] },
  { id: 'p4', name: 'Ihor Shevchuk', title: 'Frontend Engineer', location: 'Kyiv', email: 'ihor@teamconnect.app', skills: ['React', 'TypeScript'] },
  { id: 'p5', name: 'Sofiia Tkachenko', title: 'Backend Engineer', location: 'Kharkiv', email: 'sofia@teamconnect.app', skills: ['Node.js', 'PostgreSQL'] },
  { id: 'p6', name: 'Dmytro Lytvyn', title: 'Engineering Manager', location: 'Kyiv', email: 'dmytro@teamconnect.app', skills: ['Management', 'Architecture'] },
  { id: 'p7', name: 'Yuliia Savchuk', title: 'QA Engineer', location: 'Lviv', email: 'yulia@teamconnect.app', skills: ['Test automation', 'Playwright'] },
  { id: 'p8', name: 'Taras Hnatiuk', title: 'Data Analyst', location: 'Remote', email: 'taras@teamconnect.app', skills: ['SQL', 'Power BI'] },
  { id: 'p9', name: 'Iryna Pavlenko', title: 'Operations Lead', location: 'Dnipro', email: 'iryna@teamconnect.app', skills: ['Processes', 'Budgeting'] },
  { id: 'p10', name: 'Maksym Rudenko', title: 'Product Designer', location: 'Kyiv', email: 'maksym@teamconnect.app', skills: ['Figma', 'Prototyping'] },
  { id: 'p11', name: 'Kateryna Moroz', title: 'Frontend Engineer', location: 'Remote', email: 'kateryna@teamconnect.app', skills: ['React', 'Storybook'] },
  { id: 'p12', name: 'Viktor Oliinyk', title: 'DevOps Engineer', location: 'Kharkiv', email: 'viktor@teamconnect.app', skills: ['Docker', 'Kubernetes'] },
  { id: 'p13', name: 'Anna Kravets', title: 'Product Designer', location: 'Lviv', email: 'anna@teamconnect.app', skills: ['Figma', 'Design systems'] },
  { id: 'p14', name: 'Oleh Bondar', title: 'QA Engineer', location: 'Kyiv', email: 'oleh@teamconnect.app', skills: ['Test automation', 'Cypress'] },
]

export const TEAMS: Team[] = [
  { id: 't1', name: 'Payments platform', department: 'Product', leadId: 'p1', description: 'Online payments and subscriptions for customers.', roles: [
    { id: 'r1', name: 'Team lead', personId: 'p1', share: 50, skills: ['Strategy'] },
    { id: 'r2', name: 'Product designer', personId: null, share: 100, skills: ['Figma'] },
    { id: 'r3', name: 'Frontend developer', personId: 'p4', share: 100, skills: ['React'] },
    { id: 'r4', name: 'Backend developer', personId: 'p5', share: 60, skills: ['Node.js'] },
    { id: 'r5', name: 'QA engineer', personId: null, share: 50, skills: ['Test automation'] },
  ] },
  { id: 't2', name: 'Customer onboarding', department: 'Product', leadId: 'p3', description: 'The first experience of new users.', roles: [
    { id: 'r6', name: 'Team lead', personId: 'p3', share: 60, skills: ['UX research'] },
    { id: 'r7', name: 'Frontend developer', personId: 'p11', share: 100, skills: ['React'] },
    { id: 'r8', name: 'Analyst', personId: 'p8', share: 50, skills: ['SQL'] },
  ] },
  { id: 't3', name: 'Design system', department: 'Technology', leadId: 'p10', description: 'Shared components and guidelines.', roles: [
    { id: 'r9', name: 'Team lead', personId: 'p10', share: 100, skills: ['Figma'] },
    { id: 'r10', name: 'Frontend developer', personId: 'p11', share: 0, skills: ['Storybook'] },
    { id: 'r11', name: 'Designer', personId: 'p3', share: 40, skills: ['Figma'] },
  ] },
  { id: 't4', name: 'Platform and DevOps', department: 'Technology', leadId: 'p6', description: 'Infrastructure, deployment and monitoring.', roles: [
    { id: 'r12', name: 'Team lead', personId: 'p6', share: 100, skills: ['Management'] },
    { id: 'r13', name: 'DevOps engineer', personId: 'p12', share: 100, skills: ['Kubernetes'] },
    { id: 'r14', name: 'Backend developer', personId: 'p5', share: 40, skills: ['PostgreSQL'] },
    { id: 'r15', name: 'SRE engineer', personId: null, share: 100, skills: ['Docker'] },
  ] },
  { id: 't5', name: 'Quality', department: 'Technology', leadId: 'p7', description: 'Testing and quality standards.', roles: [
    { id: 'r16', name: 'Team lead', personId: 'p7', share: 100, skills: ['Playwright'] },
  ] },
  { id: 't6', name: 'People and culture', department: 'Operations', leadId: 'p2', description: 'Hiring, onboarding and growth.', roles: [
    { id: 'r17', name: 'Team lead', personId: 'p2', share: 100, skills: ['Onboarding'] },
    { id: 'r18', name: 'Recruiter', personId: null, share: 100, skills: [] },
  ] },
  { id: 't7', name: 'Finance', department: 'Operations', leadId: 'p9', description: 'Budget, reporting and purchasing.', roles: [
    { id: 'r19', name: 'Team lead', personId: 'p9', share: 100, skills: ['Budgeting'] },
    { id: 'r20', name: 'Analyst', personId: 'p8', share: 50, skills: ['Power BI'] },
  ] },
]

export const INITIAL_REQUESTS: ChangeRequest[] = [
  { id: 'q1', kind: 'assign', teamId: 't4', roleId: 'r15', personId: 'p12', startDate: '2027-01-15', authorId: 'p6', status: 'pending' },
  { id: 'q2', kind: 'assign', teamId: 't6', roleId: 'r18', personId: 'p9', startDate: '2026-12-01', authorId: 'p2', status: 'rejected', comment: 'Iryna is already at 100% allocation' },
]

export function allocation(teams: Team[], personId: string) {
  return teams.flatMap((team) => team.roles).filter((role) => role.personId === personId).reduce((sum, role) => sum + role.share, 0)
}
