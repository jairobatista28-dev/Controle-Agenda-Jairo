import { useEffect, useState } from 'react';
import apiService from '../services/api';
import { DashboardMetrics, MeetingsByDay, MeetingsByType, TopInstitution, TopCourse } from '../types';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Calendar, Users, CheckCircle, Clock, X } from 'lucide-react';
import toast from 'react-hot-toast';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export const DashboardPage = () => {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [meetingsByDay, setMeetingsByDay] = useState<MeetingsByDay | null>(null);
  const [meetingsByType, setMeetingsByType] = useState<MeetingsByType | null>(null);
  const [topInstitutions, setTopInstitutions] = useState<TopInstitution[]>([]);
  const [topCourses, setTopCourses] = useState<TopCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const [metrics, byDay, byType, institutions, courses] = await Promise.all([
        apiService.getDashboardMetrics(startDate, endDate),
        apiService.getMeetingsByDay(startDate, endDate),
        apiService.getMeetingsByType(startDate, endDate),
        apiService.getTopInstitutions(startDate, endDate),
        apiService.getTopCourses(startDate, endDate),
      ]);

      setMetrics(metrics);
      setMeetingsByDay(byDay);
      setMeetingsByType(byType);
      setTopInstitutions(institutions);
      setTopCourses(courses);
    } catch (error) {
      toast.error('Erro ao carregar dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, [startDate, endDate]);

  if (loading) {
    return (
      <div className="container-main flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  const dayData = meetingsByDay ? Object.entries(meetingsByDay).map(([day, count]) => ({ day: day.substring(0, 3), count })) : [];
  const typeData = meetingsByType ? [
    { name: 'Presencial', value: meetingsByType.Presencial },
    { name: 'Online', value: meetingsByType.Online },
    { name: 'Híbrida', value: meetingsByType.Híbrida },
  ] : [];

  return (
    <div className="container-main">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">📊 Dashboard Executivo</h1>
        <p className="text-gray-600">Acompanhe as métricas e resultados das reuniões comerciais</p>
      </div>

      {/* Filtro de período */}
      <div className="card mb-8 flex gap-4 items-end">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Data Inicial</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="input-field" />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Data Final</label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="input-field" />
        </div>
        <button onClick={loadDashboard} className="btn-primary">Filtrar</button>
      </div>

      {/* KPIs */}
      {metrics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <MetricCard icon={<Calendar size={24} />} title="Total de Reuniões" value={metrics.totalMeetings} color="bg-blue-100" />
          <MetricCard icon={<CheckCircle size={24} />} title="Realizadas" value={metrics.completedMeetings} color="bg-green-100" />
          <MetricCard icon={<Clock size={24} />} title="Agendadas" value={metrics.scheduledMeetings} color="bg-yellow-100" />
          <MetricCard icon={<X size={24} />} title="Canceladas" value={metrics.cancelledMeetings} color="bg-red-100" />
          <MetricCard icon={<Users size={24} />} title="Instituições" value={metrics.uniqueInstitutions} color="bg-purple-100" />
        </div>
      )}

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Reuniões por Dia */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Reuniões por Dia da Semana</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dayData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Reuniões por Tipo */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Distribuição por Tipo</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={typeData} cx="50%" cy="50%" labelLine={false} label={(entry) => `${entry.name}: ${entry.value}`} outerRadius={80} fill="#8884d8" dataKey="value">
                {typeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Instituições e Cursos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Top Instituições</h2>
          <div className="space-y-3">
            {topInstitutions.slice(0, 5).map((inst, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium text-gray-900">{idx + 1}º {inst.institution}</span>
                <span className="badge badge-info">{inst.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Cursos Mais Apresentados</h2>
          <div className="space-y-3">
            {topCourses.slice(0, 5).map((course, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium text-gray-900">{idx + 1}º {course.course}</span>
                <span className="badge badge-info">{course.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface MetricCardProps {
  icon: React.ReactNode;
  title: string;
  value: number;
  color: string;
}

const MetricCard = ({ icon, title, value, color }: MetricCardProps) => (
  <div className="card">
    <div className={`${color} w-12 h-12 rounded-lg flex items-center justify-center mb-3 text-blue-600`}>
      {icon}
    </div>
    <p className="text-sm text-gray-600 mb-1">{title}</p>
    <p className="text-3xl font-bold text-gray-900">{value}</p>
  </div>
);
