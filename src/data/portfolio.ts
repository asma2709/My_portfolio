import type { LucideIcon } from 'lucide-react';
import {
  Brain,
  Code2,
  Database,
  Cpu,
  GitBranch,
  LineChart,
  Layers,
  Users,
  Zap,
  ShieldAlert,
  MapPin,
  AudioLines,
  BookOpen,
  Award,
  Trophy,
} from 'lucide-react';

export const PERSONAL = {
  name: 'Asma Shajahan',
  shortName: 'Asma Shajahan',
  role: 'AI-ML Engineer',
  tagline: 'BEYOND THE CODE. INTO THE FUTURE.',
  college: 'Sri Eshwar College Of Engineering',
  degree: 'B.E. Computer Science and Engineering (AI & ML)',
  duration: '2025 – 2029',
  cgpa: '8.8',
  location: 'Coimbatore, India',
  phone: '7200436363',
  email: 'asma270907@gmail.com',
  resumeUrl: '/ASMA_S_Resume.pdf',
  resumeFileName: 'Asma_Shajahan_Resume.pdf',
};

export const isConfiguredEmail = (email: string) =>
  Boolean(email && !email.endsWith('@example.com'));

export const isConfiguredUrl = (url: string) =>
  Boolean(url && url !== '#');

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PARAGRAPHS = [
  "I'm Asma Shajahan, a CSE (AI & ML) student at Sri Eshwar College Of Engineering with hands-on experience in Python, Machine Learning, AI, IoT, and software development. I've built AI/ML and IoT-based projects involving audio classification, predictive analysis, and real-time monitoring.",
  "With strong problem-solving skills backed by 170+ LeetCode and 1300+ SkillRack problems solved, I'm actively seeking opportunities in Machine Learning and AI/ML roles.",
];

export const ABOUT_STATS = [
  { value: '8.8', label: 'B.E. CGPA' },
  { value: '170+', label: 'LeetCode Solved' },
  { value: '1300+', label: 'SkillRack Solved' },
];

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Programming Languages',
    icon: Code2,
    skills: ['C++', 'C', 'Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    title: 'AI / ML',
    icon: Brain,
    skills: ['AI', 'Machine Learning'],
  },
  {
    title: 'Frameworks & Libraries',
    icon: Layers,
    skills: ['FastAPI', 'Spring Boot', 'Tailwind CSS'],
  },
  {
    title: 'Tools & Platforms',
    icon: GitBranch,
    skills: ['Git', 'GitHub', 'Postman'],
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['MySQL'],
  },
  {
    title: 'Soft Skills & Languages',
    icon: Users,
    skills: ['Leadership', 'Problem Solving', 'Communication', 'Teamwork', 'English', 'Hindi'],
  },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  accent: 'violet' | 'cyan' | 'fuchsia';
};

export const PROJECTS: Project[] = [
  {
    title: 'MastiQ — AI-Based Bovine Mastitis Detection',
    category: 'AI/ML + IoT · SIH Shortlisted · 2026',
    description:
      'AI/IoT-based bovine mastitis detection system using cattle health and milk-quality parameters. Proposed hardware architecture integrates ESP32 with temperature, EC, activity, rumination, and milk-yield sensors; paired with a Flutter monitoring app and simulated website demo for real-time visualization and risk alerts.',
    tags: ['ESP32 (Proposed HW)', 'IoT', 'Flutter', 'Python', 'Machine Learning', 'MySQL'],
    icon: Zap,
    accent: 'violet',
  },
  {
    title: 'AI-Based Poultry Health & Activity Monitoring System',
    category: 'MSME Idea Hackathon 6.0 · 2026',
    description:
      'Proposed an IoT-based poultry health monitoring system to track movement, activity, temperature, and water-access behavior, with an AI/ML-based monitoring and alert framework for identifying abnormal behavioral patterns and supporting early intervention.',
    tags: ['ESP32', 'Sensors', 'IoT', 'Embedded Systems', 'Machine Learning'],
    icon: Cpu,
    accent: 'cyan',
  },
  {
    title: 'AI-Based Unauthorized Electric Fence Detection & Wildlife Protection',
    category: 'IoT & Embedded Systems · 2026',
    description:
      'Developed an IoT-based electric fence monitoring system using ESP32 to detect unauthorized usage and support real-time monitoring, integrating NEO-6M GPS and SIM800L for location tracking and GSM-based alerts during fence-related incidents.',
    tags: ['ESP32', 'NEO-6M GPS', 'SIM800L', 'IoT', 'Embedded Systems'],
    icon: ShieldAlert,
    accent: 'fuchsia',
  },
  {
    title: 'Smart Tourist Safety Monitoring & Geo-Fencing Incident Response',
    category: 'Java & Spring Boot · 2026',
    description:
      'Web-based tourist safety monitoring system built with Java and Spring Boot REST APIs for tourist registration, safety zones, and SOS incident management, implementing geo-fencing logic to monitor tourist locations and generate real-time safety alerts.',
    tags: ['Java', 'Spring Boot', 'MySQL', 'REST APIs'],
    icon: MapPin,
    accent: 'violet',
  },
  {
    title: 'Audio Language Model (ALM) for Environmental Sound Analysis',
    category: 'Deep Learning · 2026',
    description:
      'Environmental sound classification system built using Python, TensorFlow/Keras, and Librosa with MFCC, Mel-spectrogram, and Chroma feature extraction, training an LSTM-based audio classification model on the UrbanSound8K dataset.',
    tags: ['Python', 'LSTM', 'TensorFlow/Keras', 'Librosa', 'UrbanSound8K'],
    icon: AudioLines,
    accent: 'cyan',
  },
  {
    title: 'Mentorship Matching System',
    category: 'FastAPI Web Platform · 2025',
    description:
      'Built a mentor–learner matching platform based on skills, interests, and availability using Python and FastAPI, featuring user registration, profile management, and matching logic to connect learners with suitable mentors.',
    tags: ['Python', 'FastAPI', 'REST API', 'HTML', 'CSS', 'MySQL'],
    icon: Users,
    accent: 'fuchsia',
  },
  {
    title: 'Library Management',
    category: 'Web Application · 2025',
    description:
      'Developed a Library Management System to automate book issuing, returning, and record management to reduce manual work and improve efficiency; reached the Final Round of a Self Hackathon Competition.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    icon: BookOpen,
    accent: 'violet',
  },
];

export type Achievement = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Smart India Hackathon (SIH) · 2026',
    description:
      'Shortlisted for the Final Submission Round with an AI/IoT-based bovine mastitis early-risk detection solution.',
    icon: Trophy,
  },
  {
    title: 'MSME Idea Hackathon 6.0 · 2026',
    description:
      'Ranked among the Top 40 of 115 teams for an AI-powered integrated poultry farming solution.',
    icon: Award,
  },
  {
    title: 'SelfE Hackathon · 2025',
    description: 'Shortlisted for the Finals with a Library Management System.',
    icon: Cpu,
  },
  {
    title: 'Competitive Coding Milestones',
    description:
      'Solved 170+ problems on LeetCode and 1300+ problems on SkillRack.',
    icon: Code2,
  },
];

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  score?: string;
};

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Mastering Data Structures and Algorithms using C and C++',
    issuer: 'Udemy',
    year: '2026',
  },
  {
    title: 'C Training Program',
    issuer: 'IIT Bombay Spoken Tutorial',
    year: '2025',
    score: '95%',
  },
  {
    title: 'C Programming Course',
    issuer: 'Infosys',
    year: '2025',
  },
  {
    title: 'Python',
    issuer: 'NPTEL',
    year: '2026',
    score: '85%',
  },
];

export type EducationItem = {
  institution: string;
  location: string;
  degree: string;
  period: string;
  detail: string;
  icon: LucideIcon;
};

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Sri Eshwar College Of Engineering',
    location: 'Coimbatore',
    degree: 'B.E. Computer Science and Engineering (AI & ML)',
    period: '2025 – 2029',
    detail: 'CGPA: 8.8',
    icon: Cpu,
  },
  {
    institution: 'Little Angel Matriculation Higher Secondary School',
    location: 'Namakkal',
    degree: 'Higher Secondary (HSC)',
    period: '2024 – 2025',
    detail: 'Percentage: 92%',
    icon: BookOpen,
  },
  {
    institution: 'Kandaswami Kandar Matriculation Higher Secondary School',
    location: 'Namakkal',
    degree: 'SSLC',
    period: '2022 – 2023',
    detail: 'Percentage: 91.8%',
    icon: BookOpen,
  },
];

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/asma2709', icon: GitBranch },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/asma2709/', icon: LineChart },
];
