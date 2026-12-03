export interface DjangoInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  expectedKeypoints: string[];
  modelAnswer: string;
}

export interface DjangoInterviewRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const DJANGO_INTERVIEW_ROUNDS: DjangoInterviewRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Interview',
    shortTitle: 'Round 1: HR & Intro',
    category: 'HR / Behavioral',
    description: 'Self-introduction, resume walkthrough, strengths, weakness, career motivations, 5-year vision, and project challenges.',
  },
  {
    round: 2,
    title: 'Round 2 — Django Fundamentals & MVT Architecture',
    shortTitle: 'Round 2: Core & MVT',
    category: 'Technical',
    description: 'What is Django, core features, MVT architecture, request-response cycle, project vs app, manage.py, and settings.py.',
  },
  {
    round: 3,
    title: 'Round 3 — Models, Database & ORM',
    shortTitle: 'Round 3: Models & ORM',
    category: 'Technical',
    description: 'Django Models, QuerySets, filter vs get, CRUD operations, ForeignKeys, ManyToMany, on_delete, and CASCADE.',
  },
  {
    round: 4,
    title: 'Round 4 — Migrations',
    shortTitle: 'Round 4: Migrations',
    category: 'Technical',
    description: 'makemigrations vs migrate, how Django tracks schema changes, migration lifecycle, and status commands.',
  },
  {
    round: 5,
    title: 'Round 5 — Views, URLs & Routing',
    shortTitle: 'Round 5: Views & URLs',
    category: 'Technical',
    description: 'FBV vs CBV, HttpResponse, render, redirect, JsonResponse, URL patterns, path, include, and URL parameters.',
  },
  {
    round: 6,
    title: 'Round 6 — Django Templates & DTL',
    shortTitle: 'Round 6: Templates & DTL',
    category: 'Technical',
    description: 'DTL syntax, template variables, tags, filters, template inheritance, {% extends %}, {% block %}, and {% include %}.',
  },
  {
    round: 7,
    title: 'Round 7 — Forms & Authentication',
    shortTitle: 'Round 7: Forms & Auth',
    category: 'Technical',
    description: 'Django Forms vs ModelForm, validation and is_valid(), User model, user registration, login/logout, sessions vs cookies.',
  },
  {
    round: 8,
    title: 'Round 8 — Security & Best Practices',
    shortTitle: 'Round 8: Security',
    category: 'Technical',
    description: 'CSRF tokens, XSS mitigation, SQL injection prevention via ORM, PBKDF2 password hashing, permissions, and RBAC.',
  },
  {
    round: 9,
    title: 'Round 9 — Django Admin Panel',
    shortTitle: 'Round 9: Django Admin',
    category: 'Technical',
    description: 'Built-in Admin interface, createsuperuser, admin.site.register, list_display, search_fields, and list_filter.',
  },
  {
    round: 10,
    title: 'Round 10 — Django REST Framework (DRF) & APIs',
    shortTitle: 'Round 10: DRF & APIs',
    category: 'Technical',
    description: 'REST APIs, Serializers vs ModelSerializers, APIView vs ViewSets, Routers, HTTP methods & status codes, React integration, and CORS.',
  },
  {
    round: 11,
    title: 'Round 11 — Middleware, Signals & Caching',
    shortTitle: 'Round 11: Middleware & Signals',
    category: 'Technical',
    description: 'Middleware request-response hooks, custom middleware, pre_save/post_save signals, view decorators, and caching mechanisms.',
  },
];

import { DJANGO_QUESTIONS_PART_1 } from './djangoQuestionsPart1';
import { DJANGO_QUESTIONS_PART_2 } from './djangoQuestionsPart2';
import { DJANGO_QUESTIONS_PART_3 } from './djangoQuestionsPart3';

export const DJANGO_MOCK_INTERVIEW_QUESTIONS: DjangoInterviewQuestion[] = [
  ...DJANGO_QUESTIONS_PART_1,
  ...DJANGO_QUESTIONS_PART_2,
  ...DJANGO_QUESTIONS_PART_3,
];
