import React from 'react';
import { Meeting } from '../types';
import { Edit2, Trash2 } from 'lucide-react';

interface MeetingTableProps {
  meetings: Meeting[];
  onEdit: (meeting: Meeting) => void;
  onDelete: (id: number) => void;
}

export const MeetingTable: React.FC<MeetingTableProps> = ({ meetings, onEdit, onDelete }) => {
  const getStatusColor = (status: string) => {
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

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Presencial':
        return 'bg-blue-100 text-blue-800';
      case 'Online':
        return 'bg-purple-100 text-purple-800';
      case 'Híbrida':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (meetings.length === 0) {
    return (
      <div className="card text-center py-12">
        <p className="text-gray-500 text-lg">Nenhuma reunião encontrada</p>
      </div>
    );
  }

  return (
    <div className="card overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Data</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Horário</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Instituição</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Curso</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Cidade</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Tipo</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Ações</th>
          </tr>
        </thead>
        <tbody>
          {meetings.map((meeting, idx) => (
            <tr key={meeting.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="px-6 py-4 text-sm text-gray-900">{new Date(meeting.date).toLocaleDateString('pt-BR')}</td>
              <td className="px-6 py-4 text-sm text-gray-900 font-medium">{meeting.time}</td>
              <td className="px-6 py-4 text-sm text-gray-900 font-medium">{meeting.institution}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{meeting.course}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{meeting.city}</td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(meeting.type)}`}>{meeting.type}</span>
              </td>
              <td className="px-6 py-4 text-sm">
                <span className={`badge ${getStatusColor(meeting.status)}`}>{meeting.status}</span>
              </td>
              <td className="px-6 py-4 text-sm space-x-2 flex">
                <button
                  onClick={() => onEdit(meeting)}
                  className="text-blue-600 hover:text-blue-900 transition-colors"
                  title="Editar"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => onDelete(meeting.id)}
                  className="text-red-600 hover:text-red-900 transition-colors"
                  title="Deletar"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
