// src/data.ts  — the CV, pressed into glass
export type ProjectArt = 'dragon' | 'bench'
export interface Project {
  id: string
  title: string
  year: string
  tagline: string
  desc: string
  tags: string[]
  credits: [string, string][]
  specs: [string, string][]
  art: ProjectArt
  repo?: string
  action: { label: string; copy: string; toast: string }
  featured?: boolean
}

export interface ExperienceEntry {
  id: string
  role: string
  org: string
  mode: string
  period: string
  stack: string[]
  summary: string
  specs: [string, string][]
  footnote?: string
}

export const projects: Project[] = [
  {
    id: 'gregport',
    title: 'gregport',
    year: 'multi-tenant saas',
    tagline: 'a production-grade support-ticketing backend in go — correctness, isolation and operational resilience, end to end. the chrome dragon above is its guardian.',
    desc: 'built end-to-end around correctness: strict tenant isolation on every data-access path, optimistic concurrency, idempotency middleware and a transactional outbox so side effects happen exactly once — even under retries. not deployed yet; it exists as a reference implementation of production backend patterns, tested against real infrastructure.',
    tags: ['go', 'postgresql', 'redis', 'elasticsearch', 'docker', 's3'],
    credits: [
      ['role', 'design + build · team lead'],
      ['stack', 'go · postgresql · redis · elasticsearch · docker · s3'],
      ['status', 'reference implementation · not deployed yet'],
      ['repo', 'github.com/HenriNorman/gregport'],
    ],
    specs: [
      ['architecture', 'layered controller → service → repository with clean separation; jwt auth with refresh rotation; strict tenant isolation across all data access paths.'],
      ['data integrity', 'optimistic concurrency control, idempotency middleware and a transactional outbox pattern guaranteeing exactly-once side effects under retries.'],
      ['async pipeline', 'outbox-driven asynq workers for email, notifications, webhooks and search indexing — with retries, circuit breakers and dead-letter queues.'],
      ['real-time & search', 'sse real-time updates with replay support; elasticsearch full-text search with automatic postgresql fallback.'],
      ['storage & exports', 'presigned s3 attachments with a quarantine flow; streaming csv exports for large datasets.'],
      ['production readiness', 'full twelve-factor setup: structured logging, health probes, graceful shutdown, multi-stage docker builds, ci pipeline and integration tests against real infrastructure.'],
    ],
    art: 'dragon',
    repo: 'https://github.com/HenriNorman/gregport',
    action: { label: 'copy the stack', copy: 'go · postgresql · redis · elasticsearch · docker · s3', toast: 'stack copied — go build something resilient' },
    featured: true,
  },
]

export const bench = {
  title: 'the bench',
  line: 'the rest of the workshop — experiments, scripts and works-in-progress, straight from the source.',
  url: 'https://github.com/HenriNorman',
  tags: ['github', 'go', 'python', 'open source'],
}

export interface Skill { name: string; pct: number; label?: string }
export interface SkillGroup { title: string; tone: 'sky' | 'aqua' | 'amber'; note: string; skills: Skill[] }
export const skillGroups: SkillGroup[] = [
  {
    title: 'core system', tone: 'sky', note: 'daily drivers',
    skills: [
      { name: 'Golang', pct: 92 }, { name: 'PostgreSQL', pct: 90 },
      { name: 'Redis', pct: 85 }, { name: 'Docker', pct: 84 },
    ],
  },
  {
    title: 'frameworks & data', tone: 'aqua', note: 'fluent',
    skills: [
      { name: 'Django', pct: 86 }, { name: 'Laravel', pct: 82 },
      { name: 'Elasticsearch', pct: 76 }, { name: 'MongoDB', pct: 70 },
    ],
  },
  {
    title: 'toolchain', tone: 'amber', note: 'ship it',
    skills: [
      { name: 'CI/CD', pct: 82 }, { name: 'Linux', pct: 84 },
      { name: 'Git', pct: 90 }, { name: 'S3 storage', pct: 78 },
    ],
  },
]

export const locale: Skill[] = [
  { name: 'Arabic', pct: 100, label: 'native' },
  { name: 'English', pct: 92, label: 'C2' },
  { name: 'French', pct: 25, label: 'installing…' },
]

export const services: string[] = [
  'rest api design', 'auth & authorization', 'logging · monitoring · observability',
  'scaling & performance', 'backend security', 'systems architecture',
  'concurrency (i/o vs cpu)', 'layered architecture', 'api contracts · openapi · webhooks',
  'configuration management', 'effective communication', 'twelve-factor methodology',
  'error handling & fault tolerance', 'caching & invalidation', 'team leadership',
  'testing · mocking · tdd', 'background job processing',
]

export const toolbox: string[] = [
  'python', 'java', 'bash', 'mysql', 'sqlite', 'sql server', 'websockets / sse',
  'webhooks', 'task queues', 'caching', 'openapi', 'testing frameworks', 'automation', 'opencode',
]

export interface Principle { title: string; dur: string; body: string }
export const principles: Principle[] = [
  { title: 'optimism is a feature', dur: '3:12', body: 'aero was the last interface that believed the future would be nice. i keep that promise in backend form: systems that are fast, friendly and honest about what they are doing — structured logs, health probes, and no silent failures.' },
  { title: 'layers you can see through', dur: '4:05', body: 'controller → service → repository, like panels of glass: each layer does one job and shows you the next. strict tenant isolation lives in the repository layer, so no request ever wanders into another tenant’s sky.' },
  { title: 'exactly once, even under retries', dur: '2:48', body: 'the transactional outbox plus idempotency middleware means a retried request never sends two emails or fires two webhooks. optimistic concurrency keeps writers honest. correctness is the calm underneath the gloss.' },
  { title: 'glossy outside, strict inside', dur: '5:21', body: 'the chrome is decorative; the engineering is not. twelve-factor configuration, integration tests against real infrastructure, multi-stage docker builds, graceful shutdown. the dragon is shiny because the fundamentals are boring.' },
]

export interface Note { id: string; n: string; w: string; t: string }
export const seedNotes: Note[] = [
  { id: 's1', n: 'mika', w: 'the dragon guards the outbox. exactly once, exactly beautiful.', t: '09:41' },
  { id: 's2', n: 'juno', w: 'gregport’s tenant isolation is tighter than my css. respect.', t: '12:07' },
  { id: 's3', n: 'aero_fan_2004', w: 'a go backend with a vista dream skin. the future we were promised.', t: '17:26' },
]

export const experience: ExperienceEntry[] = [
  {
    id: 'upwork',
    role: 'Backend Engineer',
    org: 'Upwork',
    mode: 'freelancing',
    period: '02/2024 → 09/2026',
    stack: ['Laravel', 'Golang', 'Django', 'REST APIs', 'MySQL / PostgreSQL', 'Redis', 'Docker', 'GitHub', 'AWS'],
    summary:
      'backend systems for client-facing products — application services connecting internal data, customer workflows and external integrations, delivered end-to-end across ~20 contracts for international clients.',
    specs: [
      ['apis', 'REST APIs with explicit request validation, authentication/authorization and structured error responses over clean controller → service → repository layers.'],
      ['pipelines', 'integration jobs pulling and normalizing external API data into internal models; queued background workers with idempotent processing and reconciliation so retries never created duplicate records.'],
      ['infra', 'SQL-backed data for accounts, product configuration and operational records; Redis caching and task queues, Docker environments, GitHub CI and AWS deploys with production logging and monitoring.'],
      ['ownership', 'traced production discrepancies end-to-end — source APIs, transformation logic, database state, downstream services; reviewed changes and shaped decisions on service boundaries, retry behaviour and data ownership.'],
    ],
    footnote: 'upwork record closed with the account (regional platform restrictions) — the experience remains.',
  },
]

export const sections = [
  { id: 'sky', label: 'sky' },
  { id: 'experience', label: 'experience' },
  { id: 'work', label: 'work' },
  { id: 'stack', label: 'stack' },
  { id: 'contact', label: 'contact' },
  { id: 'about', label: 'about' },
] as const
export type SectionId = (typeof sections)[number]['id']
export const identity = {
  name: 'Odai Dhiab',
  role: 'Senior Backend / Full-Stack Developer',
  freelance: {
     label: 'freelance · 2023–2025',
     line: '20 projects · international clients · Go / Django / Laravel',
     note: 'Upwork account closed due to regional platform restrictions.',
  },
  email: 'odaidhiab@gmail.com',
  phone: '+963 990 468 546',
  phoneHref: 'tel:+963990468546',
  github: 'https://github.com/HenriNorman',
  githubLabel: 'github.com/HenriNorman',
  location: 'damascus, syria · utc+3',
  timeZone: 'Asia/Damascus',
  education: 'B.Sc. Computer Engineering · Damascus University, Faculty of IT',
  gpa: 'GPA 3.4 / 4.0 · software engineering, backend, cloud',
}
