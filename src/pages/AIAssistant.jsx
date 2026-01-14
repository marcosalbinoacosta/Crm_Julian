import React, { useState, useEffect } from 'react';
import LeadTable from '../components/LeadTable';

// Placeholder URL for Webhook
const WEBHOOK_URL = 'https://TU-N8N-WEBHOOK';

const AIAssistant = () => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);

    // Initial Fetch
    useEffect(() => {
        const fetchLeads = async () => {
            try {
                // Mock Data simulation
                setTimeout(() => {
                    setLeads([
                        { id: 1, name: 'Juan Pérez', car: 'Toyota Corolla 2024', age: '2h', message: 'Hola Juan, vi que consultaste por el Corolla. ¿Te gustaría agendar un test drive?', status: 'PENDIENTE' },
                        { id: 2, name: 'Maria Gonzalez', car: 'Ford Ranger', age: '5h', message: 'Hola Maria, tenemos financiación exclusiva para la Ranger este mes. Avísame si te interesa más info.', status: 'PENDIENTE' },
                        { id: 3, name: 'Carlos Ruiz', car: 'Peugeot 208', age: '1d', message: 'Carlos, el 208 es una gran elección. ¿Buscas manual o automático?', status: 'CONTACTADO' },
                    ]);
                    setLoading(false);
                }, 1000);
            } catch (error) {
                console.error("Error fetching leads:", error);
                setLoading(false);
            }
        };

        fetchLeads();
    }, []);

    // Update lead message locally
    const handleUpdateMessage = (id, newMessage) => {
        setLeads(leads.map(lead =>
            lead.id === id ? { ...lead, message: newMessage } : lead
        ));
    };

    // Send corrected message
    const handleSend = async (lead) => {
        try {
            if (!window.confirm(`¿Confirmas el envío a ${lead.name}?`)) return;

            console.log("Sending to webhook:", lead);
            // await axios.post(`${WEBHOOK_URL}/send`, { ...lead });

            alert(`Mensaje enviado a ${lead.name}!`);

            // Update status locally
            setLeads(leads.map(l => l.id === lead.id ? { ...l, status: 'ENVIADO' } : l));

        } catch (error) {
            console.error("Error sending message:", error);
            alert("Error al enviar mensaje");
        }
    };

    // Discard lead
    const handleDiscard = (id) => {
        if (window.confirm('¿Estás seguro de descartar este lead?')) {
            setLeads(leads.filter(l => l.id !== id));
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Cola de Mensajes IA</h3>
                <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full border border-gray-200">
                    Sincronizado: hace 1 min
                </span>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64 bg-white rounded-lg shadow">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand"></div>
                </div>
            ) : (
                <LeadTable
                    leads={leads}
                    onUpdateMessage={handleUpdateMessage}
                    onSend={handleSend}
                    onDiscard={handleDiscard}
                />
            )}
        </div>
    );
};

export default AIAssistant;
