// Tipos de usuário
export type UserRole = 'admin' | 'manager' | 'seller';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

// Tipos de reunião
export type MeetingType = 'Presencial' | 'Online' | 'Híbrida';
export type MeetingStatus = 'Agendada' | 'Realizada' | 'Cancelada' | 'Reagendada';

export interface Meeting {
  id: number;
  date: string;
  dayOfWeek: string;
  course: string;
  institution: string;
  city: string;
  responsibleId: number;
  time: string;
  type: MeetingType;
  status: MeetingStatus;
  observations?: string;
  responsible?: User;
  createdAt: string;
  updatedAt: string;
}

// Tipos de meta
export interface Goal {
  id: number;
  sellerId: number;
  weeklyGoal: number;
  monthlyGoal: number;
  week: number;
  month: number;
  year: number;
  createdAt: string;
  updatedAt: string;
}

// Dashboard
export interface DashboardMetrics {
  totalMeetings: number;
  completedMeetings: number;
  scheduledMeetings: number;
  cancelledMeetings: number;
  uniqueInstitutions: number;
  uniqueCourses: number;
  inPersonMeetings: number;
  onlineMeetings: number;
  hybridMeetings: number;
}

export interface MeetingsByDay {
  [key: string]: number;
}

export interface MeetingsByType {
  Presencial: number;
  Online: number;
  Híbrida: number;
}

export interface TopInstitution {
  institution: string;
  count: number;
}

export interface TopCourse {
  course: string;
  count: number;
}
