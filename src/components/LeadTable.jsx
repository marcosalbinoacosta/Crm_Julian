import React from 'react';
import { Send, Trash2 } from 'lucide-react';

const LeadTable = ({ leads, onUpdateMessage, onSend, onDiscard }) => {
    // Sort leads: PENDING (PENDIENTE) first
    const sortedLeads = [...leads].sort((a, b) => {
        if (a.status === 'PENDIENTE' && b.status !== 'PENDIENTE') return -1;
        if (a.status !== 'PENDIENTE' && b.status === 'PENDIENTE') return 1;
        return 0;
    });

    return (
        <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full text-left border-collapse">
                <thead className="bg-gray-100 border-b border-gray-200 text-gray-600 uppercase text-xs font-semibold">
                    <tr>
                        <th className="px-6 py-4">Nombre</th>
                        <th className="px-6 py-4">Auto</th>
                        <th className="px-6 py-4">Mensaje IA</th>
                        <th className="px-6 py-4 text-center">Acciones</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {sortedLeads.length === 0 ? (
                        <tr>
                            <td colSpan="4" className="px-6 py-8 text-center text-gray-400">
                                No hay leads pendientes.
                            </td>
                        </tr>
                    ) : (
                        sortedLeads.map((lead) => (
                            <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-medium text-gray-900">{lead.name}</div>
                                    <div className="text-xs text-gray-500 mt-1">Antigüedad: {lead.age}</div>
                                    <div className={`mt-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${lead.status === 'PENDIENTE'
                                        ? 'bg-yellow-100 text-yellow-800'
                                        : 'bg-green-100 text-green-800'
                                        }`}>
                                        {lead.status}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-700 font-medium">
                                    {lead.car}
                                </td>
                                <td className="px-6 py-4 w-1/3">
                                    <textarea
                                        className="w-full text-sm border border-gray-300 rounded p-2 focus:ring-2 focus:ring-brand focus:border-brand transition shadow-sm resize-none h-24 text-gray-700"
                                        value={lead.message}
                                        onChange={(e) => onUpdateMessage(lead.id, e.target.value)}
                                        placeholder="Escribe o corrige el mensaje..."
                                    />
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <div className="flex items-center justify-center space-x-3">
                                        <button
                                            onClick={() => onSend(lead)}
                                            className="p-2 bg-brand text-white rounded-full hover:bg-black/20 hover:text-white transition shadow-sm"
                                            title="Enviar Mensaje"
                                        >
                                            <Send size={18} />
                                        </button>
                                        <button
                                            onClick={() => onDiscard(lead.id)}
                                            className="p-2 bg-white border border-gray-300 text-gray-500 rounded-full hover:bg-gray-100 hover:text-red-600 transition shadow-sm"
                                            title="Descartar Lead"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default LeadTable;
