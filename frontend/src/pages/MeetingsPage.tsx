import { useEffect, useState } from 'react';
import apiService from '../services/api';
import { Meeting } from '../types';
import { Plus, Edit2, Trash2, Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';
import { MeetingModal } from '../components/MeetingModal';
import { MeetingTable } from '../components/MeetingTable';

export const MeetingsPage = () => {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState<Meeting | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const loadMeetings = async () => {
    try {
      setLoading(true);
      const data = await apiService.getMeetings({
        institution: searchTerm || undefined,
        type: filterType || undefined,
        status: filterStatus || undefined,
      });
      setMeetings(data);
    } catch (error) {
      toast.error('Erro ao carregar reuniões');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMeetings();
  }, [searchTerm, filterType, filterStatus]);

  const handleCreateOrUpdate = async (meetingData: any) => {
    try {
      if (editingMeeting) {
        await apiService.updateMeeting(editingMeeting.id, meetingData);
        toast.success('Reunião atualizada com sucesso');
      } else {
        await apiService.createMeeting(meetingData);
        toast.success('Reunião criada com sucesso');
      }
      setShowModal(false);
      setEditingMeeting(null);
      loadMeetings();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erro ao salvar reunião');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja deletar esta reunião?')) {
      try {
        await apiService.deleteMeeting(id);
        toast.success('Reunião deletada com sucesso');
        loadMeetings();
      } catch (error) {
        toast.error('Erro ao deletar reunião');
      }
    }
  };

  const handleEdit = (meeting: Meeting) => {
    setEditingMeeting(meeting);
    setShowModal(true);
  };

  return (
    <div className="container-main">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">📋 Reuniões</h1>
          <p className="text-gray-600">Gerencie todas as reuniões comerciais</p>
        </div>
        <button
          onClick={() => {
            setEditingMeeting(null);
            setShowModal(true);
          }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          Nova Reunião
        </button>
      </div>

      {/* Filtros */}
      <div className="card mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Buscar Instituição</label>
            <div className="relative">
              <Search size={20} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar..."
                className="input-field pl-10"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="input-field">
              <option value="">Todos</option>
              <option value="Presencial">Presencial</option>
              <option value="Online">Online</option>
              <option value="Híbrida">Híbrida</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="input-field">
              <option value="">Todos</option>
              <option value="Agendada">Agendada</option>
              <option value="Realizada">Realizada</option>
              <option value="Cancelada">Cancelada</option>
              <option value="Reagendada">Reagendada</option>
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={loadMeetings} className="w-full btn-secondary flex items-center justify-center gap-2">
              <Filter size={20} />
              Limpar Filtros
            </button>
          </div>
        </div>
      </div>

      {/* Tabela */}
      {loading ? (
        <div className="card flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Carregando reuniões...</p>
          </div>
        </div>
      ) : (
        <MeetingTable meetings={meetings} onEdit={handleEdit} onDelete={handleDelete} />
      )}

      {/* Modal */}
      {showModal && <MeetingModal isOpen={showModal} onClose={() => setShowModal(false)} onSubmit={handleCreateOrUpdate} meeting={editingMeeting} />}
    </div>
  );
};
