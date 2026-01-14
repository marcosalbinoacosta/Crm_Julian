import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Users, Settings, Bot, ListFilter, Calendar } from 'lucide-react';
import logo from '../assets/logo.jpg';

const Layout = () => {
    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-brand text-white flex flex-col shadow-xl z-20">
                <div className="p-4 border-b border-red-800/50 flex justify-center">
                    <img src={logo} alt="Nissan Fiorani" className="w-full h-auto object-contain rounded-md" />
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive ? 'bg-white/10 text-white shadow-inner border border-white/10' : 'text-red-100 hover:text-white hover:bg-white/10'
                            }`
                        }
                    >
                        <LayoutDashboard size={20} />
                        <span className="font-medium">Dashboard</span>
                    </NavLink>

                    <NavLink
                        to="/ai-assistant"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive ? 'bg-white/10 text-white shadow-inner border border-white/10' : 'text-red-100 hover:text-white hover:bg-white/10'
                            }`
                        }
                    >
                        <Bot size={20} />
                        <span className="font-medium">Asistente IA</span>
                    </NavLink>

                    <NavLink
                        to="/pipeline"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive ? 'bg-white/10 text-white shadow-inner border border-white/10' : 'text-red-100 hover:text-white hover:bg-white/10'
                            }`
                        }
                    >
                        <ListFilter size={20} />
                        <span className="font-medium">Pipeline</span>
                    </NavLink>

                    <NavLink
                        to="/calendar"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive ? 'bg-white/10 text-white shadow-inner border border-white/10' : 'text-red-100 hover:text-white hover:bg-white/10'
                            }`
                        }
                    >
                        <Calendar size={20} />
                        <span className="font-medium">Calendario</span>
                    </NavLink>

                    <NavLink
                        to="/customers"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive ? 'bg-white/10 text-white shadow-inner border border-white/10' : 'text-red-100 hover:text-white hover:bg-white/10'
                            }`
                        }
                    >
                        <Users size={20} />
                        <span className="font-medium">Base Clientes</span>
                    </NavLink>
                </nav>

                <div className="p-4 border-t border-red-800/50">
                    <div className="bg-red-900/50 rounded-lg p-3">
                        <p className="text-xs text-red-200">Usuario conectado</p>
                        <p className="text-sm font-medium text-white">Vendedor #1</p>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-gray-50 flex flex-col">
                <header className="bg-white border-b border-gray-200 px-8 py-6 sticky top-0 z-10 shadow-sm flex-none">
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">CRM de Ventas</h2>
                            <p className="text-gray-500 text-sm mt-1">Fiorani Nissan - Panel de Control</p>
                        </div>
                        <div className="h-8 w-8 bg-brand rounded-full text-white flex items-center justify-center font-bold">
                            F
                        </div>
                    </div>
                </header>

                <div className="p-8 flex-1">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
