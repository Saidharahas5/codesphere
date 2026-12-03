export type TargetRole = string;

export type CompanyTier =
  | 'Product & FAANG (Google, Amazon, Microsoft)'
  | 'High-Growth Tech Startups (Swiggy, Razorpay, Zomato)'
  | 'Service & Mass Recruiters (TCS NQT, Infosys, Wipro)'
  | 'Fintech & Banking (JPMorgan, Goldman Sachs)';

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  college: string;
  degree: string;
  branch: string;
  graduationYear: string;
  targetRole: TargetRole;
  targetCompanyTier: CompanyTier;
  skills: string[];
  bio?: string;
  streakDays: number;
  lastActiveDate: string;
  dailyGoalMinutes: number;
}

export type QuizTopic =
  | 'Python'
  | 'Java'
  | 'Data Structures & Algorithms'
  | 'SQL & Databases'
  | 'Frontend & Web'
  | 'Quantitative Aptitude'
  | 'Computer Science Core (OS/DBMS/CN)'
  | 'Data Science & Machine Learning'
  | 'DevOps & Cloud Architecture'
  | 'Cybersecurity & Networks'
  | 'Mobile Development';

export interface QuizQuestion {
  id: string;
  topic: string;
  targetRole?: TargetRole;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
}

export interface QuizResult {
  id: string;
  date: string;
  topic: string;
  totalQuestions: number;
  correctCount: number;
  scorePercentage: number;
  timeSpentSeconds: number;
  strongAreas: string[];
  weakAreas: string[];
}

export interface SyllabusDayTopic {
  title: string;
  description: string;
  keyPoints?: string[];
}

export interface RoadmapTask {
  id: string;
  day: string;
  topic: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced';
  tasks: string[];
  topics?: SyllabusDayTopic[];
  hours: number;
  resourceType: string;
  practiceQuestion: string;
  completed?: boolean;
}

export interface RoadmapPhase {
  weekNumber: number;
  title: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced';
  goal: string;
  dailyPlan: RoadmapTask[];
}

export interface LearningRoadmap {
  role?: TargetRole;
  summary: string;
  priorityFocus: string[];
  durationMode?: '30-days' | '8-weeks';
  daily30Plan?: RoadmapTask[];
  weeklyPhases: RoadmapPhase[];
  recommendedProjects: Array<{
    title: string;
    description: string;
    techStack: string[];
  }>;
  highYieldInterviewQuestions: string[];
  generatedAt?: string;
  source?: 'gemini-ai' | 'rule-based';
}

export interface InterviewEvaluation {
  score: number;
  verdict: string;
  technicalAccuracy: string;
  communicationClarity: string;
  missingConcepts: string[];
  strengths: string[];
  modelAnswer: string;
}

export interface InterviewRecord {
  id: string;
  timestamp: string;
  role: TargetRole;
  question: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  studentAnswer: string;
  evaluation: InterviewEvaluation;
}

export interface CodingProblem {
  id: string;
  title: string;
  slug: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  companies: string[];
  description: string;
  examples: Array<{
    input: string;
    output: string;
    explanation?: string;
  }>;
  constraints: string[];
  starterCode: {
    javascript: string;
    python: string;
  };
  testCases: Array<{
    input: any;
    expected: any;
  }>;
  hints: string[];
  solved?: boolean;
}

export interface ChecklistTask {
  id: string;
  phaseId: number;
  phaseName: string;
  dayRange: string;
  title: string;
  description: string;
  completed: boolean;
  category: 'setup' | 'frontend' | 'backend' | 'integration' | 'ai' | 'deployment';
}

export interface ProjectDayTask {
  day: number;
  title: string;
  description: string;
  completed?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  techStack: string[];
  features: string[];
  architecture: string;
  learningOutcomes: string[];
  githubUrl?: string;
  completed: boolean;
  duration?: string;
  levelBadge?: string;
  concepts?: string[];
  goal?: string;
  dailyPlan?: ProjectDayTask[];
  starterCode?: string;
  starterFiles?: Array<{ fileName: string; code: string; language?: string }>;
  expectedOutput?: string;
  databaseStructure?: string;
  tablesToCreate?: Array<{ table: string; columns: string[] }>;
  finalQueries?: string[];
}
