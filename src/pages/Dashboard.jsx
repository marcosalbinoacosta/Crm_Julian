import React from 'react';
import { TrendingUp, Users, CheckCircle, DollarSign, AlertCircle } from 'lucide-react';

const StatCard = ({ title, value, subtext, icon: Icon, trend }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-brand">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-sm text-gray-500 font-medium">{title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
            </div>
            <div className="p-2 bg-red-50 rounded-lg text-brand">
                <Icon size={24} />
            </div>
        </div>
        {subtext && (
            <div className={`mt-4 text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-gray-500'}`}>
                {subtext}
            </div>
        )}
    </div>
);

const Dashboard = () => {
    return (
        <div className="space-y-8">
            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Ventas Mes"
                    value="8"
                    subtext="+2 vs mes pasado"
                    icon={TrendingUp}
                    trend="up"
                />
                <StatCard
                    title="Leads Activos"
                    value="42"
                    subtext="15 nuevos hoy"
                    icon={Users}
                    trend="up"
                />
                <StatCard
                    title="Tasa Cierre"
                    value="18%"
                    subtext="Objetivo: 20%"
                    icon={CheckCircle}
                />
                <StatCard
                    title="Ingresos Est."
                    value="$124M"
                    subtext="En Pipeline"
                    icon={DollarSign}
                />
            </div>

            {/* Urgent Tasks */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
                    <h3 className="font-bold text-gray-800 flex items-center gap-2">
                        <AlertCircle size={18} className="text-brand" />
                        Tareas Urgentes
                    </h3>
                    <span className="text-xs font-semibold bg-red-100 text-brand px-2 py-1 rounded">3 Pendientes</span>
                </div>
                <div className="divide-y divide-gray-100">
                    <div className="p-4 hover:bg-gray-50 transition flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <input type="checkbox" className="rounded border-gray-300 text-brand focus:ring-brand" />
                            <span className="text-gray-700">Llamar a Cliente: Juan Pérez (Interesado en Frontier)</span>
                        </div>
                        <span className="text-xs text-red-600 font-medium">Vence hoy 14:00</span>
                    </div>
                    <div className="p-4 hover:bg-gray-50 transition flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <input type="checkbox" className="rounded border-gray-300 text-brand focus:ring-brand" />
                            <span className="text-gray-700">Follow-up: Presupuesto Kicks para Maria</span>
                        </div>
                        <span className="text-xs text-orange-600 font-medium">Vence hoy 16:30</span>
                    </div>
                    <div className="p-4 hover:bg-gray-50 transition flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <input type="checkbox" className="rounded border-gray-300 text-brand focus:ring-brand" />
                            <span className="text-gray-700">Confirmar Test Drive: Roberto (Sentra)</span>
                        </div>
                        <span className="text-xs text-gray-500">Mañana 09:00</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
