export type Availability = 'pilot' | 'release-candidate' | 'chat-verified' | 'planned';

export interface FileRef {
  url: string;
  file: string;
  bytes: number;
  sha256: string;
}

export interface Skill {
  id: string;
  slug: string;
  name: string;
  collection_id: string;
  collection: string;
  order_in_collection: number;
  description: string;
  business_outcome: string;
  audience?: string;
  roles: string[];
  industries: string[];
  functions: string[];
  keywords: string[];
  example_invocations: string[];
  min_information: string[];
  optional_enrichment: string[];
  expected_outputs: string[];
  beyond_a_prompt: string[];
  schedule?: { schedulable?: string; recommended?: string; data_source?: string; status?: string };
  data_levels?: { level_1?: string; level_2?: string; level_3?: string };
  runtime?: {
    primary?: string;
    licence?: string;
    not_supported?: string[];
    connectors_required?: string;
    code_execution?: string;
    scheduling?: string;
  };
  compatibility: {
    status: string | null;
    static_validation: string | null;
    static_validation_date: string | null;
    chat_validation_date: string | null;
    simulation: string | null;
  };
  release_status?: string;
  version: string | null;
  known_limitations: string[];
  wave?: string;
  priority_score?: number;
  input_types: string[];
  availability: Availability;
  download: (FileRef & { files: string[] }) | null;
  samples: { files: { name: string; url: string; bytes: number }[]; zip: FileRef } | null;
  preview: {
    main: string | null;
    scheduled: string | null;
    images: string[];
    bottom_line: string | null;
    next_best_actions: string[];
    sample_invocation: string | null;
    scheduled_invocation: string | null;
  } | null;
  interactive: string | null;
  quick_start: {
    url: string;
    what_it_does: string | null;
    when_to_use: string | null;
    advantages: { title: string; text: string }[];
  } | null;
  sample_invocation?: string;
  first_run?: string;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  description: string;
  order: number;
  skill_ids: string[];
  counts: {
    total: number;
    available: number;
    pilot: number;
    release_candidate: number;
    chat_verified: number;
    planned: number;
    schedulable: number;
  };
}

export interface Bundle {
  id: string;
  kind: 'collection' | 'industry' | 'library';
  name: string;
  url: string;
  file: string;
  bytes: number;
  sha256: string;
  skills: string[];
  entries: string[];
}

export interface ResponsiveImage {
  alt: string;
  width: number;
  height: number;
  webp: { url: string; w: number }[];
  jpg: { url: string; w: number }[];
  placeholder: string | null;
}

export interface Guide {
  id: string;
  title: string;
  url: string;
  group: 'core' | 'it-kit';
  order: number;
  bytes: number;
}

export interface Site {
  name: string;
  tagline: string;
  supporting: string;
  preview_notice: string;
  affiliation: string;
  repository_url: string | null;
  site_url?: string | null;
  license_note: string;
  generated: string;
  catalog_generated: string;
  library_versions: string[];
  counts: {
    skills: number;
    available: number;
    pilot: number;
    release_candidate: number;
    chat_verified: number;
    planned: number;
    collections: number;
  };
  install: {
    status_note: string | null;
    steps: string[];
    before_you_start: { need: string; why: string }[];
    first_run: Record<string, string>;
    schedule_steps: string[];
    troubleshooting?: { see: string; cause: string; fix: string }[];
  };
  guides: Guide[];
  images: Record<string, ResponsiveImage>;
  image_credits: string | null;
}

export interface Industry {
  slug: string;
  collection_id: string;
  name: string;
  short_name: string;
  image: string;
  eyebrow: string;
  headline: string;
  intro: string;
  card_line: string;
  outcomes: { title: string; text: string; skills: string[] }[];
  universal: string[];
}

/** Light record the app loads up front (cards, search, filters). The full Skill is lazy-loaded per page. */
export type SkillSummary = Pick<
  Skill,
  | 'id' | 'slug' | 'name' | 'collection_id' | 'collection' | 'order_in_collection' | 'description' | 'business_outcome'
  | 'roles' | 'industries' | 'functions' | 'keywords' | 'example_invocations' | 'expected_outputs' | 'min_information'
  | 'input_types' | 'availability' | 'priority_score' | 'version' | 'first_run' | 'sample_invocation'
> & {
  download: FileRef | null;
  schedulable: boolean;
  connectors: string | null;
  bottom_line: string | null;
  preview_prompt: string | null;
  /** Labels of the roles this skill belongs to (attached for search; not in the catalog file). */
  role_names?: string[];
};
