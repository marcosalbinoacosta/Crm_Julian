import React, { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, getDay, addMonths, subMonths } from 'date-fns';
import { es } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, MapPin, Calendar as CalendarIcon } from 'lucide-react';

const initialEvents = [
    { id: 1, date: new Date(new Date().getFullYear(), new Date().getMonth(), 5), title: 'Test Drive Versa', client: 'Juan Perez', time: '10:00' },
    { id: 2, date: new Date(new Date().getFullYear(), new Date().getMonth(), 12), title: 'Entrega Kicks', client: 'Maria Gomez', time: '15:30' },
    { id: 3, date: new Date(new Date().getFullYear(), new Date().getMonth(), 12), title: 'Reunión Ventas', client: 'Equipo', time: '09:00' },
    { id: 4, date: new Date(new Date().getFullYear(), new Date().getMonth(), 20), title: 'Test Drive Frontier', client: 'Carlos Ruiz', time: '11:00' },
    { id: 5, date: new Date(new Date().getFullYear(), new Date().getMonth(), 25), title: 'Entrega Sentra', client: 'Laura Diaz', time: '17:00' },
];

const WEEKDAYS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

const CalendarPage = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Calculate empty days for start of month
    const startDay = getDay(monthStart);
    const emptyDays = Array(startDay).fill(null);

    const getEventsForDay = (date) => {
        return initialEvents.filter(event => isSameDay(event.date, date));
    };

    const selectedDayEvents = getEventsForDay(selectedDate);

    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

    return (
        <div className="flex h-full gap-8">
            {/* Calendar Grid */}
            <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col">
                {/* Header */}
                <div className="p-4 flex items-center justify-between border-b border-gray-200 bg-gray-50">
                    <h2 className="text-xl font-bold text-gray-900 capitalize">
                        {format(currentDate, 'MMMM yyyy', { locale: es })}
                    </h2>
                    <div className="flex items-center gap-2">
                        <button onClick={prevMonth} className="p-2 hover:bg-gray-200 rounded-full transition">
                            <ChevronLeft size={20} className="text-gray-600" />
                        </button>
                        <button onClick={nextMonth} className="p-2 hover:bg-gray-200 rounded-full transition">
                            <ChevronRight size={20} className="text-gray-600" />
                        </button>
                    </div>
                </div>

                {/* Week Days */}
                <div className="grid grid-cols-7 border-b border-gray-200">
                    {WEEKDAYS.map(day => (
                        <div key={day} className="py-2 text-center text-xs font-semibold text-gray-500 uppercase">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Days Grid */}
                <div className="grid grid-cols-7 flex-1 auto-rows-fr bg-gray-100 gap-px">
                    {emptyDays.map((_, i) => (
                        <div key={`empty-${i}`} className="bg-white" />
                    ))}

                    {days.map(day => {
                        const events = getEventsForDay(day);
                        const isSelected = isSameDay(day, selectedDate);
                        const isToday = isSameDay(day, new Date());

                        return (
                            <div
                                key={day.toString()}
                                onClick={() => setSelectedDate(day)}
                                className={`bg-white p-2 min-h-[100px] cursor-pointer hover:bg-gray-50 transition relative
                  ${isSelected ? 'ring-2 ring-inset ring-brand' : ''}
                `}
                            >
                                <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full
                  ${isToday ? 'bg-brand text-white' : 'text-gray-700'}
                `}>
                                    {format(day, 'd')}
                                </span>

                                <div className="mt-2 space-y-1">
                                    {events.map((event, idx) => (
                                        <div key={idx} className="block group">
                                            {/* Dot for small spaces */}
                                            <div className="h-2 w-2 rounded-full bg-brand mx-auto md:hidden" />
                                            {/* Label for larger spaces */}
                                            <div className="hidden md:block text-xs bg-red-50 text-brand px-1 py-0.5 rounded truncate border border-red-100">
                                                {event.title}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Side Panel: Selected Day Events */}
            <div className="w-80 bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col h-full">
                <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4 mb-4">
                    Agenda: {format(selectedDate, 'EEEE d', { locale: es })}
                </h3>

                <div className="flex-1 overflow-y-auto space-y-4">
                    {selectedDayEvents.length === 0 ? (
                        <div className="text-center text-gray-500 py-8">
                            <CalendarIcon size={48} className="mx-auto mb-2 text-gray-300" />
                            <p>No hay eventos programados</p>
                        </div>
                    ) : (
                        selectedDayEvents.map(event => (
                            <div key={event.id} className="bg-gray-50 p-4 rounded-lg border-l-4 border-brand">
                                <p className="text-xs text-gray-500 font-bold mb-1">{event.time}</p>
                                <h4 className="font-bold text-gray-900">{event.title}</h4>
                                <p className="text-sm text-gray-600 mt-1 flex items-center gap-1">
                                    <MapPin size={12} />
                                    {event.client}
                                </p>
                            </div>
                        ))
                    )}
                </div>

                <button className="mt-4 w-full py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition font-medium">
                    Agendar Evento
                </button>
            </div>
        </div>
    );
};

export default CalendarPage;
