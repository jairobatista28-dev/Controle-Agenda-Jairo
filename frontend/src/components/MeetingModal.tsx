import React from 'react';
import { Meeting, MeetingStatus, MeetingType } from '../types';
import { X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface MeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  meeting?: Meeting | null;
}

export const MeetingModal: React.FC<MeetingModalProps> = ({ isOpen, onClose, onSubmit, meeting }) => {
  const { user } = useAuth();
  const [formData, setFormData] = React.useState({
    date: meeting?.date || '',
    course: meeting?.course || '',
    institution: meeting?.institution || '',
    city: meeting?.city || '',
    responsibleId: meeting?.responsibleId || user?.id || 0,
    time: meeting?.time || '',
    type: (meeting?.type || 'Presencial') as MeetingType,
    status: (meeting?.status || 'Agendada') as MeetingStatus,
    observations: meeting?.observations || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-96 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">{meeting ? 'Editar Reunião' : 'Nova Reunião'}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Data *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Horário *</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Instituição *</label>
              <input
                type="text"
                name="institution"
                value={formData.institution}
                onChange={handleChange}
                placeholder="Ex: Faculdade ABC"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Curso *</label>
              <input
                type="text"
                name="course"
                value={formData.course}
                onChange={handleChange}
                placeholder="Ex: Administração"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Cidade *</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Ex: São Paulo"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tipo *</label>
              <select name="type" value={formData.type} onChange={handleChange} className="input-field" required>
                <option value="Presencial">Presencial</option>
                <option value="Online">Online</option>
                <option value="Híbrida">Híbrida</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Status *</label>
              <select name="status" value={formData.status} onChange={handleChange} className="input-field" required>
                <option value="Agendada">Agendada</option>
                <option value="Realizada">Realizada</option>
                <option value="Cancelada">Cancelada</option>
                <option value="Reagendada">Reagendada</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Observações</label>
              <textarea
                name="observations"
                value={formData.observations}
                onChange={handleChange}
                placeholder="Adicione observações sobre a reunião..."
                className="input-field resize-none"
                rows={3}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-3 justify-end pt-4 border-t border-gray-200 mt-6">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancelar
            </button>
            <button type="submit" className="btn-primary">
              {meeting ? 'Atualizar' : 'Criar'} Reunião
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
