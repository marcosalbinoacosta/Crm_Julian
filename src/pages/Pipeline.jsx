import React, { useState, useEffect } from 'react';

// 1. MEJORA DE LA FUNCIÓN DE NORMALIZACIÓN (Arregla traducciones)
const normalizeStage = (stageName) => {
    if (!stageName) return 'Nuevo Prospecto'; // Cambiado de 'Nuevo Lead'
    const s = String(stageName).toLowerCase();

    if (s.includes('contact')) return 'Contactado';
    if (s.includes('test')) return 'Test Drive';
    if (s.includes('negoc')) return 'Negociación';
    if (s.includes('vendido') || s.includes('entrega')) return 'Vendido';

    return 'Nuevo Prospecto';
};

const Pipeline = () => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLeads = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch('http://localhost:5678/webhook-test/leads');

                if (!response.ok) {
                    throw new Error(`Error HTTP: ${response.status}`);
                }

                const rawData = await response.json();
                console.log("📦 Estructura recibida:", rawData);

                let dataArray = [];

                // CASO 1: n8n envió { data: [...] }
                if (rawData.data && Array.isArray(rawData.data)) {
                    dataArray = rawData.data;
                }
                // CASO 2: n8n envió la lista directa [...]
                else if (Array.isArray(rawData)) {
                    dataArray = rawData;
                }
                // CASO 3: Llegó un objeto suelto
                else if (rawData && typeof rawData === 'object') {
                    dataArray = [rawData];
                }

                console.log(`✅ Procesando ${dataArray.length} clientes...`);

                const formattedLeads = dataArray.map((item, index) => ({
                    id: item.id || index, // Usa ID o índice
                    title: item.Nombre || item.Cliente || "Sin Nombre",
                    subtitle: item.Modelo || "Modelo no especificado",
                    stage: normalizeStage(item.Etapa),
                    date: item.Fecha_Venta || new Date().toISOString()
                }));

                setLeads(formattedLeads);

            } catch (err) {
                console.error("🔥 Error crítico:", err);
                setError("Error al procesar los datos.");
            } finally {
                setLoading(false);
            }
        };

        fetchLeads();
    }, []);

    // 2. FUNCIÓN PARA FILTRAR (Solo mostramos leads recientes o activos)
    const activeLeads = leads.filter(lead => {
        // Criterio 1: Si está en etapas avanzadas, mostrar SIEMPRE
        if (lead.stage === 'Negociación' || lead.stage === 'Test Drive') return true;

        // Criterio 2: Si es 'Nuevo' o 'Contactado', solo mostrar si es reciente (ej: últimos 90 días)
        const leadDate = new Date(lead.date);
        const threeMonthsAgo = new Date();
        threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

        return leadDate > threeMonthsAgo;
    });

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-gray-50">
                <div className="text-xl font-semibold text-red-800 animate-pulse">
                    Cargando Embudo...
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-8 text-center text-red-600">
                <p>{error}</p>
                <button onClick={() => window.location.reload()} className="mt-4 underline">
                    Reintentar
                </button>
            </div>
        );
    }

    // 3. CAMBIOS EN EL RENDERIZADO (Títulos y Datos Limpios)
    const columns = ['Nuevo Prospecto', 'Contactado', 'Test Drive', 'Negociación', 'Vendido']; // Nombres corregidos

    return (
        <div className="flex h-full flex-col p-6 bg-gray-50">
            <h1 className="mb-6 text-2xl font-bold text-gray-900">Embudo de Ventas</h1> {/* Título corregido */}

            <div className="flex flex-1 gap-4 overflow-x-auto pb-4">
                {columns.map((colTitle) => (
                    <div key={colTitle} className="min-w-[300px] flex-1 rounded-lg bg-gray-100 p-4 shadow-sm">
                        <h2 className="mb-4 font-bold text-gray-700 border-b border-gray-200 pb-2 flex justify-between">
                            {colTitle}
                            <span className="text-xs bg-gray-200 px-2 py-1 rounded-full text-gray-600">
                                {activeLeads.filter(l => l.stage === colTitle).length}
                            </span>
                        </h2>

                        <div className="flex flex-col gap-3">
                            {/* USAMOS activeLeads EN LUGAR DE leads COMPLETOS */}
                            {activeLeads.filter(l => l.stage === colTitle).map((lead) => (
                                <div key={lead.id} className="cursor-pointer rounded-md bg-white p-4 shadow-sm hover:shadow-md transition-shadow border-l-4 border-red-800">
                                    <h3 className="font-semibold text-gray-900 truncate">{lead.title}</h3>

                                    {/* Ocultar modelo si no existe */}
                                    {lead.subtitle && lead.subtitle !== "Modelo no especificado" && (
                                        <p className="text-sm text-gray-500">{lead.subtitle}</p>
                                    )}

                                    {/* Validar fecha antes de mostrar */}
                                    {!isNaN(new Date(lead.date).getTime()) && (
                                        <span className="mt-2 inline-block rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-700">
                                            {new Date(lead.date).toLocaleDateString()}
                                        </span>
                                    )}
                                </div>
                            ))}

                            {activeLeads.filter(l => l.stage === colTitle).length === 0 && (
                                <p className="text-center text-sm text-gray-400 italic py-4">
                                    Sin prospectos activos
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Pipeline;