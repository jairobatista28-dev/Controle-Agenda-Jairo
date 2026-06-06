import axios, { AxiosInstance } from 'axios';
import { AuthResponse, User, Meeting } from '../types';

class APIService {
  private api: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('token');
    this.api = axios.create({
      baseURL: '/api',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Interceptor para adicionar token em todas as requisições
    this.api.interceptors.request.use((config) => {
      if (this.token) {
        config.headers.Authorization = `Bearer ${this.token}`;
      }
      return config;
    });
  }

  // Auth
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>('/auth/login', {
      email,
      password,
    });
    this.token = response.data.token;
    localStorage.setItem('token', this.token);
    return response.data;
  }

  async register(name: string, email: string, password: string): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>('/auth/register', {
      name,
      email,
      password,
    });
    this.token = response.data.token;
    localStorage.setItem('token', this.token);
    return response.data;
  }

  logout(): void {
    this.token = null;
    localStorage.removeItem('token');
  }

  // Meetings
  async getMeetings(filters?: {
    institution?: string;
    course?: string;
    city?: string;
    type?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<Meeting[]> {
    const response = await this.api.get<Meeting[]>('/meetings', { params: filters });
    return response.data;
  }

  async getMeetingById(id: number): Promise<Meeting> {
    const response = await this.api.get<Meeting>(`/meetings/${id}`);
    return response.data;
  }

  async createMeeting(meeting: Omit<Meeting, 'id' | 'createdAt' | 'updatedAt'>): Promise<Meeting> {
    const response = await this.api.post<{ meeting: Meeting }>('/meetings', meeting);
    return response.data.meeting;
  }

  async updateMeeting(id: number, meeting: Partial<Meeting>): Promise<Meeting> {
    const response = await this.api.put<{ meeting: Meeting }>(`/meetings/${id}`, meeting);
    return response.data.meeting;
  }

  async deleteMeeting(id: number): Promise<void> {
    await this.api.delete(`/meetings/${id}`);
  }

  async getWeeklyView(startDate: string): Promise<Record<string, Meeting[]>> {
    const response = await this.api.get<Record<string, Meeting[]>>('/meetings/weekly', {
      params: { startDate },
    });
    return response.data;
  }

  // Dashboard
  async getDashboardMetrics(startDate?: string, endDate?: string) {
    const response = await this.api.get('/dashboard/metrics', {
      params: { startDate, endDate },
    });
    return response.data;
  }

  async getMeetingsByDay(startDate?: string, endDate?: string) {
    const response = await this.api.get('/dashboard/by-day', {
      params: { startDate, endDate },
    });
    return response.data;
  }

  async getMeetingsByType(startDate?: string, endDate?: string) {
    const response = await this.api.get('/dashboard/by-type', {
      params: { startDate, endDate },
    });
    return response.data;
  }

  async getTopInstitutions(startDate?: string, endDate?: string) {
    const response = await this.api.get('/dashboard/top-institutions', {
      params: { startDate, endDate },
    });
    return response.data;
  }

  async getTopCourses(startDate?: string, endDate?: string) {
    const response = await this.api.get('/dashboard/top-courses', {
      params: { startDate, endDate },
    });
    return response.data;
  }
}

export default new APIService();
