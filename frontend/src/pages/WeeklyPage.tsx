import { useEffect, useState } from 'react';
import apiService from '../services/api';
import { Meeting } from '../types';
import { format, startOfWeek } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

export const WeeklyPage = () => {
  const [weekStart, setWeekStart] = useState<Date>(startOfWeek(new Date()));
  const [weekView, setWeekView] = useState<Record<string, Meeting[]>>({});
  const [loading, setLoading] = useState(true);

  const loadWeekView = async () => {
    try {
      setLoading(true);
      const formattedDate = format(weekStart, 'yyyy-MM-dd');
      const data = await apiService.getWeeklyView(formattedDate);
      setWeekView(data);
    } catch (error) {
      toast.error('Erro ao carregar agenda semanal');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeekView();
  }, [weekStart]);

  const goToPreviousWeek = () => {
    const newDate = new Date(weekStart);
    newDate.setDate(newDate.getDate() - 7);
    setWeekStart(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(weekStart);
    newDate.setDate(newDate.getDate() + 7);
    setWeekStart(newDate);
  };

  const goToCurrentWeek = () => {
    setWeekStart(startOfWeek(new Date()));
  };

  const days = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Realizada':
        return 'bg-green-50 border-green-200';
      case 'Cancelada':
        return 'bg-red-50 border-red-200';
      case 'Agendada':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Realizada':
        return 'badge-success';
      case 'Cancelada':
        return 'badge-danger';
      case 'Agendada':
        return 'badge-info';
      default:
        return 'badge-warning';
    }
  };

  return (
    <div className="container-main">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">🗓️ Agenda Semanal</h1>
        <p className="text-gray-600">Visualize todas as reuniões agendadas para a semana</p>
      </div>

      {/* Navegação de semana */}
      <div className="card mb-8 flex items-center justify-between">
        <button onClick={goToPreviousWeek} className="btn-secondary flex items-center gap-2">
          <ChevronLeft size={20} />
          Semana Anterior
        </button>
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-1">Semana de</p>
          <p className="text-xl font-bold text-gray-900">
            {format(weekStart, "dd 'de' MMMM", { locale: ptBR })} -{' '}
            {format(new Date(weekStart.getTime() + 6 * 24 * 60 * 60 * 1000), "dd 'de' MMMM", {
              locale: ptBR,
            })}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={goToCurrentWeek} className="btn-secondary">Hoje</button>
          <button onClick={goToNextWeek} className="btn-secondary flex items-center gap-2">
            Próxima Semana
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="card flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Carregando agenda...</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {days.map((day) => (
            <div key={day} className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4 pb-3 border-b-2 border-blue-600">{day}</h3>
              <div className="space-y-3">
                {(weekView[day] || []).length > 0 ? (
                  (weekView[day] || []).map((meeting) => (
                    <div key={meeting.id} className={`p-3 rounded-lg border-l-4 border-blue-600 ${getStatusColor(meeting.status)}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <Clock size={16} className="text-gray-600" />
                        <span className="font-bold text-gray-900">{meeting.time}</span>
                      </div>
                      <p className="font-medium text-gray-900 text-sm mb-2">{meeting.institution}</p>
                      <p className="text-xs text-gray-600 mb-2">{meeting.course}</p>
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin size={14} className="text-gray-600" />
                        <span className="text-xs text-gray-600">{meeting.city}</span>
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        <span className={`badge text-xs ${getStatusBadgeColor(meeting.status)}`}>{meeting.status}</span>
                        <span className="badge text-xs badge-info">{meeting.type}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-400 py-8">Sem reuniões agendadas</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
