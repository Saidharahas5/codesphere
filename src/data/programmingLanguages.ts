export interface LanguageCategory {
  category: string;
  languages: string[];
}

export const ALL_PROGRAMMING_LANGUAGES: string[] = [
  'Python',
  'HTML',
  'CSS',
  'Django',
  'React',
  'Java',
  'C++',
  'C',
  'JavaScript',
  'TypeScript',
  'Go (Golang)',
  'Rust',
  'C# (.NET)',
  'Kotlin',
  'Swift',
  'SQL',
  'PHP',
  'Ruby',
  'Dart',
  'Scala',
  'R',
  'Shell / Bash',
];

export const CATEGORIZED_LANGUAGES: LanguageCategory[] = [
  {
    category: 'Web & Frontend Development',
    languages: [
      'HTML',
      'CSS',
      'React',
      'JavaScript',
      'TypeScript',
    ],
  },
  {
    category: 'Backend & Frameworks',
    languages: [
      'Python',
      'Django',
      'Java',
      'Go (Golang)',
      'C# (.NET)',
      'PHP',
      'Ruby',
    ],
  },
  {
    category: 'Core & Systems Languages',
    languages: [
      'C++',
      'C',
      'Rust',
      'Kotlin',
      'Swift',
      'Dart',
      'Scala',
    ],
  },
  {
    category: 'Data, Query & Scripting',
    languages: [
      'SQL',
      'R',
      'Shell / Bash',
    ],
  },
];

// Alias for backwards compatibility
export const ALL_JOB_ROLES = ALL_PROGRAMMING_LANGUAGES;
export const CATEGORIZED_JOB_ROLES = CATEGORIZED_LANGUAGES.map((c) => ({
  category: c.category,
  roles: c.languages,
}));
