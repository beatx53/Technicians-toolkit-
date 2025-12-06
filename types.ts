
export type UserRole = 'student' | 'worker';

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  age?: string;
  role?: UserRole;
  position?: string;
}

// --- UPDATED CAREER TYPES ---
export interface Skill {
  id: string;
  name: string;
  level: number; // 0 to 100
  category: 'technical' | 'soft' | 'management';
}

export interface Certification {
  id: string;
  code: string; // e.g. "A1"
  name: string;
  status: 'locked' | 'in-progress' | 'acquired';
  description: string;
}

export interface Achievement {
  id: string;
  title: string;
  icon: string;
  dateEarned: string;
}

export interface CareerStats {
  totalHours: number;
  jobsCompleted: number;
  level: number;
  currentXp: number;
  nextLevelXp: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum Page {
  HOME = 'HOME',
  MAINTENANCE = 'MAINTENANCE',
  BUILDERS = 'BUILDERS',
  WIRING = 'WIRING',
  FINANCE = 'FINANCE',
  BUSINESS = 'BUSINESS',
  ABOUT = 'ABOUT',
  LEARNING = 'LEARNING',
  COMMUNITY = 'COMMUNITY',
}

export interface DiagnosisResponse {
  diagnosis: string;
  instructions: string[];
}

export interface ToolIdentificationResponse {
  toolName: string;
  description: string;
  usageSteps: string[];
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  usageSteps: string[];
  icon: string;
  category: string;
  imageUrl?: string;
  videoUrl?: string;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  content: string;
  detailedContent?: string;
  videoUrl?: string;
  tags: string[];
}

export interface MaintenanceLog {
  id: string;
  serviceName: string;
  date: string;
  mileage: number;
  notes: string;
  cost?: number;
}

// --- NEW TYPES FOR BUSINESS & FINANCE ---

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
  category: string;
}

export interface Job {
  id: string;
  customerName: string;
  vehicle: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  dateIn: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  vehicle: string;
}

// --- WIRING TYPES ---
export interface CircuitGuide {
  title: string;
  description: string;
  components: string[];
  steps: string[];
  connections: Array<{ from: string; to: string; type?: string }>;
  tips: string[];
}

// --- BUILDER TYPES ---
export interface ResumeData {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  summary: string;
  skills: string;
  experience: Array<{ id: string; role: string; company: string; duration: string }>;
  education: Array<{ id: string; degree: string; school: string; year: string }>;
}

export interface QuoteItem {
  id: string;
  description: string;
  qty: number;
  price: number;
  type: 'part' | 'labor';
}

export interface QuoteData {
  customerName: string;
  vehicleInfo: string;
  date: string;
  items: QuoteItem[];
  taxRate: number;
}

// --- COMMUNITY TYPES ---
export interface ForumPost {
    id: string;
    author: string;
    authorRole: string; // 'student' | 'technician'
    title: string;
    content: string;
    likes: number;
    comments: ForumComment[];
    timestamp: number;
}

export interface ForumComment {
    id: string;
    author: string;
    content: string;
    timestamp: number;
}

// --- LEARNING TYPES ---
export interface CourseModule {
  id: string;
  title: string;
  content: string; // Markdown supported
  durationMinutes: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  type: 'short' | 'long';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  image: string;
  modules: CourseModule[];
  quiz: QuizQuestion[];
  badgeIcon: string;
}

export interface UserCourseProgress {
  courseId: string;
  completedModules: string[];
  isCompleted: boolean;
  examScore?: number;
  certificateId?: string;
  dateCompleted?: string;
}
