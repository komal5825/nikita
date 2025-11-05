export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  matchScore: number;
  stage: 'applied' | 'shortlisted' | 'ai-interview' | 'panel-interview' | 'offered' | 'rejected';
  skills: string[];
  location: string;
  experience: number;
  currentCompany: string;
  appliedDate: string;
  nextInterview?: string;
  resumeUrl: string;
  avatar?: string;
  summary: string;
  timeline: TimelineEvent[];
}

export interface TimelineEvent {
  id: string;
  type: 'application' | 'screening' | 'interview' | 'transcript' | 'decision';
  title: string;
  description: string;
  timestamp: string;
  status?: 'completed' | 'pending' | 'scheduled';
}

export interface Interview {
  id: string;
  candidateId: string;
  candidateName: string;
  role: string;
  type: 'ai' | 'panel' | 'technical';
  scheduledTime: string;
  duration: number;
  status: 'scheduled' | 'completed' | 'cancelled';
  meetingLink?: string;
}

export interface Transcript {
  id: string;
  candidateId: string;
  interviewId: string;
  duration: number;
  date: string;
  entries: TranscriptEntry[];
  analysis: {
    overallScore: number;
    communication: number;
    technical: number;
    cultural: number;
    strengths: string[];
    concerns: string[];
  };
}

export interface TranscriptEntry {
  id: string;
  speaker: 'interviewer' | 'candidate';
  timestamp: string;
  text: string;
  question?: string;
  score?: number;
  aiComment?: string;
}

export const mockCandidates: Candidate[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah.chen@email.com',
    phone: '+1 (555) 123-4567',
    role: 'Senior Frontend Developer',
    matchScore: 92,
    stage: 'panel-interview',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'Testing'],
    location: 'San Francisco, CA',
    experience: 6,
    currentCompany: 'TechCorp Inc.',
    appliedDate: '2025-01-15',
    nextInterview: '2025-01-30T14:00:00',
    resumeUrl: '/mock-resume.pdf',
    summary: 'Experienced frontend developer with strong React and TypeScript skills. Led multiple high-impact projects.',
    timeline: [
      { id: 't1', type: 'application', title: 'Application Submitted', description: 'Applied via LinkedIn', timestamp: '2025-01-15T09:00:00', status: 'completed' },
      { id: 't2', type: 'screening', title: 'Resume Screened', description: 'Match score: 92%', timestamp: '2025-01-15T10:30:00', status: 'completed' },
      { id: 't3', type: 'interview', title: 'AI Interview Completed', description: 'Overall score: 88/100', timestamp: '2025-01-20T15:00:00', status: 'completed' },
      { id: 't4', type: 'interview', title: 'Panel Interview Scheduled', description: 'Technical panel with 3 engineers', timestamp: '2025-01-30T14:00:00', status: 'scheduled' },
    ],
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    email: 'marcus.j@email.com',
    phone: '+1 (555) 234-5678',
    role: 'Backend Engineer',
    matchScore: 88,
    stage: 'ai-interview',
    skills: ['Python', 'Django', 'PostgreSQL', 'Redis', 'AWS'],
    location: 'Austin, TX',
    experience: 5,
    currentCompany: 'DataFlow Systems',
    appliedDate: '2025-01-18',
    nextInterview: '2025-01-29T10:00:00',
    resumeUrl: '/mock-resume.pdf',
    summary: 'Backend specialist with deep expertise in Python and distributed systems.',
    timeline: [
      { id: 't1', type: 'application', title: 'Application Submitted', description: 'Applied via company website', timestamp: '2025-01-18T11:00:00', status: 'completed' },
      { id: 't2', type: 'screening', title: 'Resume Screened', description: 'Match score: 88%', timestamp: '2025-01-18T12:00:00', status: 'completed' },
      { id: 't3', type: 'interview', title: 'AI Interview Scheduled', description: 'Automated technical screening', timestamp: '2025-01-29T10:00:00', status: 'scheduled' },
    ],
  },
  {
    id: '3',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+1 (555) 345-6789',
    role: 'Full Stack Developer',
    matchScore: 85,
    stage: 'shortlisted',
    skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Docker'],
    location: 'New York, NY',
    experience: 4,
    currentCompany: 'StartupHub',
    appliedDate: '2025-01-20',
    resumeUrl: '/mock-resume.pdf',
    summary: 'Full-stack developer with startup experience and strong problem-solving skills.',
    timeline: [
      { id: 't1', type: 'application', title: 'Application Submitted', description: 'Applied via referral', timestamp: '2025-01-20T14:00:00', status: 'completed' },
      { id: 't2', type: 'screening', title: 'Resume Screened', description: 'Match score: 85%', timestamp: '2025-01-20T15:00:00', status: 'completed' },
    ],
  },
  {
    id: '4',
    name: 'Alex Rodriguez',
    email: 'alex.r@email.com',
    phone: '+1 (555) 456-7890',
    role: 'DevOps Engineer',
    matchScore: 90,
    stage: 'offered',
    skills: ['Kubernetes', 'Terraform', 'AWS', 'CI/CD', 'Python'],
    location: 'Seattle, WA',
    experience: 7,
    currentCompany: 'CloudScale',
    appliedDate: '2025-01-10',
    resumeUrl: '/mock-resume.pdf',
    summary: 'Senior DevOps engineer with extensive cloud infrastructure experience.',
    timeline: [
      { id: 't1', type: 'application', title: 'Application Submitted', description: 'Applied via LinkedIn', timestamp: '2025-01-10T09:00:00', status: 'completed' },
      { id: 't2', type: 'screening', title: 'Resume Screened', description: 'Match score: 90%', timestamp: '2025-01-10T10:00:00', status: 'completed' },
      { id: 't3', type: 'interview', title: 'AI Interview Completed', description: 'Overall score: 92/100', timestamp: '2025-01-15T11:00:00', status: 'completed' },
      { id: 't4', type: 'interview', title: 'Panel Interview Completed', description: 'Strong technical performance', timestamp: '2025-01-22T15:00:00', status: 'completed' },
      { id: 't5', type: 'decision', title: 'Offer Extended', description: 'Competitive package offered', timestamp: '2025-01-25T10:00:00', status: 'completed' },
    ],
  },
  {
    id: '5',
    name: 'Emily Watson',
    email: 'emily.w@email.com',
    phone: '+1 (555) 567-8901',
    role: 'Product Designer',
    matchScore: 78,
    stage: 'applied',
    skills: ['Figma', 'UI/UX', 'Prototyping', 'User Research', 'Design Systems'],
    location: 'Boston, MA',
    experience: 3,
    currentCompany: 'DesignCo',
    appliedDate: '2025-01-25',
    resumeUrl: '/mock-resume.pdf',
    summary: 'Creative product designer with a user-centered approach.',
    timeline: [
      { id: 't1', type: 'application', title: 'Application Submitted', description: 'Applied via company website', timestamp: '2025-01-25T16:00:00', status: 'completed' },
    ],
  },
];

export const mockInterviews: Interview[] = [
  {
    id: 'int1',
    candidateId: '1',
    candidateName: 'Sarah Chen',
    role: 'Senior Frontend Developer',
    type: 'panel',
    scheduledTime: '2025-01-30T14:00:00',
    duration: 60,
    status: 'scheduled',
    meetingLink: 'https://teams.microsoft.com/l/meetup-join/...',
  },
  {
    id: 'int2',
    candidateId: '2',
    candidateName: 'Marcus Johnson',
    role: 'Backend Engineer',
    type: 'ai',
    scheduledTime: '2025-01-29T10:00:00',
    duration: 45,
    status: 'scheduled',
  },
  {
    id: 'int3',
    candidateId: '1',
    candidateName: 'Sarah Chen',
    role: 'Senior Frontend Developer',
    type: 'ai',
    scheduledTime: '2025-01-20T15:00:00',
    duration: 45,
    status: 'completed',
  },
];

export const mockTranscripts: Record<string, Transcript> = {
  'can-1': {
    id: 'trans1',
    candidateId: '1',
    interviewId: 'int3',
    duration: 45,
    date: '2025-01-20',
    entries: [
      {
        id: 'e1',
        speaker: 'interviewer',
        timestamp: '00:00:30',
        text: 'Tell me about your experience with React and state management.',
        question: 'React State Management Experience',
      },
      {
        id: 'e2',
        speaker: 'candidate',
        timestamp: '00:00:35',
        text: 'I have been working with React for over 5 years now. I have extensive experience with various state management solutions including Redux, MobX, and more recently Context API with hooks. In my current role at TechCorp, I led the migration from Redux to a custom hook-based solution that reduced our bundle size by 30% and improved performance.',
        score: 9,
        aiComment: 'Strong response demonstrating deep practical experience. Good mention of performance optimization.',
      },
      {
        id: 'e3',
        speaker: 'interviewer',
        timestamp: '00:02:15',
        text: 'Can you explain the concept of reconciliation in React?',
        question: 'React Reconciliation',
      },
      {
        id: 'e4',
        speaker: 'candidate',
        timestamp: '00:02:20',
        text: 'Reconciliation is the process React uses to update the DOM efficiently. When state or props change, React creates a new virtual DOM tree and compares it with the previous one using a diffing algorithm. It identifies the minimal set of changes needed and applies only those to the real DOM. React uses keys to identify which items in a list have changed, been added, or removed.',
        score: 10,
        aiComment: 'Excellent technical explanation with clear understanding of React internals.',
      },
      {
        id: 'e5',
        speaker: 'interviewer',
        timestamp: '00:04:00',
        text: 'Describe a challenging bug you encountered and how you resolved it.',
        question: 'Problem Solving',
      },
      {
        id: 'e6',
        speaker: 'candidate',
        timestamp: '00:04:05',
        text: 'We had a memory leak in our application that only appeared in production. After extensive debugging, I discovered it was caused by event listeners not being cleaned up in a third-party library. I created a wrapper component with proper useEffect cleanup, documented the pattern for the team, and reduced our memory usage by 40%.',
        score: 9,
        aiComment: 'Demonstrates strong debugging skills and proactive approach to documentation.',
      },
    ],
    analysis: {
      overallScore: 88,
      communication: 9,
      technical: 9.5,
      cultural: 8,
      strengths: [
        'Deep technical knowledge of React ecosystem',
        'Strong problem-solving abilities',
        'Clear communication',
        'Performance optimization experience',
      ],
      concerns: [
        'Limited discussion of testing strategies',
        'Could elaborate more on team collaboration',
      ],
    },
  },
  'can-2': {
    id: 'trans2',
    candidateId: '2',
    interviewId: 'int2',
    duration: 40,
    date: '2025-01-29',
    entries: [
      {
        id: 'e1',
        speaker: 'interviewer',
        timestamp: '00:00:20',
        text: 'Tell me about your experience with backend systems.',
        question: 'Backend Experience',
      },
      {
        id: 'e2',
        speaker: 'candidate',
        timestamp: '00:00:25',
        text: 'I have 5 years of experience building scalable backend systems using Python and Django. I specialize in API design and database optimization.',
        score: 8.5,
        aiComment: 'Good technical background, clear communication.',
      },
    ],
    analysis: {
      overallScore: 82,
      communication: 8,
      technical: 8.5,
      cultural: 8,
      strengths: [
        'Strong backend expertise',
        'Good API design skills',
      ],
      concerns: [
        'Could improve on frontend knowledge',
      ],
    },
  },
  'can-3': {
    id: 'trans3',
    candidateId: '3',
    interviewId: 'int4',
    duration: 50,
    date: '2025-01-22',
    entries: [
      {
        id: 'e1',
        speaker: 'interviewer',
        timestamp: '00:00:15',
        text: 'What is your experience with full-stack development?',
        question: 'Full-Stack Experience',
      },
      {
        id: 'e2',
        speaker: 'candidate',
        timestamp: '00:00:20',
        text: 'I have 4 years of full-stack experience working with both frontend and backend technologies. I am comfortable with React, Node.js, and various databases.',
        score: 9,
        aiComment: 'Comprehensive full-stack knowledge, well-articulated.',
      },
    ],
    analysis: {
      overallScore: 90,
      communication: 9.5,
      technical: 9,
      cultural: 9,
      strengths: [
        'Excellent full-stack capabilities',
        'Strong communication',
        'Good problem-solving',
      ],
      concerns: [
        'Limited cloud experience',
      ],
    },
  },
};

export const mockTranscript = mockTranscripts['can-1'];

export const mockKPIs = {
  totalApplicants: 342,
  shortlisted: 48,
  interviewsToday: 5,
  offers: 12,
  avgMatchScore: 76,
  pipelineData: [
    { stage: 'Applied', count: 342 },
    { stage: 'Shortlisted', count: 48 },
    { stage: 'AI Interview', count: 28 },
    { stage: 'Panel', count: 15 },
    { stage: 'Offered', count: 12 },
  ],
  scoreDistribution: [
    { range: '0-20', count: 5 },
    { range: '21-40', count: 18 },
    { range: '41-60', count: 67 },
    { range: '61-80', count: 142 },
    { range: '81-100', count: 110 },
  ],
};
