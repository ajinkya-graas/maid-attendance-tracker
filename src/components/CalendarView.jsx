
import { useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, getDay, isAfter } from "date-fns";
import { ChevronLeft, ChevronRight, Check, X, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CalendarView({ maids, attendance }) {
    const [currentDate, setCurrentDate] = useState(new Date());

    const firstDayOfMonth = startOfMonth(currentDate);
    const lastDayOfMonth = endOfMonth(currentDate);
    const daysInMonth = eachDayOfInterval({ start: firstDayOfMonth, end: lastDayOfMonth });

    // Calculate stats for the current month
    const stats = maids.map(maid => {
        let present = 0;
        let absent = 0;

        daysInMonth.forEach(day => {
            if (isAfter(day, new Date())) return; // Don't count future days

            const dateKey = format(day, "yyyy-MM-dd");
            const status = (attendance[dateKey] && attendance[dateKey][maid.id]) || "present";
            if (status === "present") present++;
            else absent++;
        });

        return { ...maid, present, absent };
    });

    const getStatus = (date, maidId) => {
        const dateKey = format(date, "yyyy-MM-dd");
        return (attendance[dateKey] && attendance[dateKey][maidId]) || "present";
    };

    // Helper to account for empty days at start of month grid
    const startingDayIndex = getDay(firstDayOfMonth); // 0 = Sunday
    const emptyDays = Array.from({ length: startingDayIndex });

    return (
        <div className="space-y-6 pb-20">
            {/* Month Navigation */}
            <div className="glass-card rounded-2xl p-4 flex items-center justify-between sticky top-0 z-10">
                <button
                    onClick={() => setCurrentDate((d) => subMonths(d, 1))}
                    className="p-2 hover:bg-gray-100/50 rounded-xl text-gray-500 transition-colors"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>

                <div className="text-center">
                    <div className="text-xl font-bold text-gray-800">
                        {format(currentDate, "MMMM yyyy")}
                    </div>
                </div>

                <button
                    onClick={() => setCurrentDate((d) => addMonths(d, 1))}
                    className="p-2 hover:bg-gray-100/50 rounded-xl text-gray-500 transition-colors"
                    disabled={isSameMonth(currentDate, new Date())}
                >
                    <ChevronRight className={`w-6 h-6 ${isSameMonth(currentDate, new Date()) ? 'opacity-20' : ''}`} />
                </button>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 gap-4">
                {stats.map(maid => (
                    <motion.div
                        key={maid.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass rounded-2xl p-5"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-100 to-violet-100 flex items-center justify-center text-primary font-bold">
                                    {maid.name[0].toUpperCase()}
                                </div>
                                <span className="font-semibold text-gray-800">{maid.name}</span>
                            </div>
                            <div className="text-xs font-medium px-2 py-1 bg-gray-100 rounded-lg text-gray-500">
                                Details
                            </div>
                        </div>

                        <div className="flex gap-4 text-sm">
                            <div className="flex-1 bg-green-50/50 p-3 rounded-xl border border-green-100 flex flex-col items-center">
                                <span className="text-2xl font-bold text-green-600 mb-1">{maid.present}</span>
                                <span className="text-green-800/60 font-medium text-xs uppercase tracking-wide">Present</span>
                            </div>
                            <div className="flex-1 bg-red-50/50 p-3 rounded-xl border border-red-100 flex flex-col items-center">
                                <span className="text-2xl font-bold text-red-600 mb-1">{maid.absent}</span>
                                <span className="text-red-800/60 font-medium text-xs uppercase tracking-wide">Absent</span>
                            </div>
                        </div>

                        {/* Mini Calendar Grid for this Maid */}
                        <div className="mt-6">
                            <div className="grid grid-cols-7 gap-1 mb-2 text-center">
                                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                                    <div key={i} className="text-[10px] font-bold text-gray-400">{d}</div>
                                ))}
                            </div>
                            <div className="grid grid-cols-7 gap-1.5">
                                {emptyDays.map((_, i) => <div key={`empty-${i}`} />)}
                                {daysInMonth.map(day => {
                                    const isFuture = isAfter(day, new Date()) && !isSameDay(day, new Date());
                                    const status = getStatus(day, maid.id);
                                    const isAbsent = status === "absent";
                                    const isToday = isSameDay(day, new Date());

                                    return (
                                        <div key={day.toString()} className="flex justify-center">
                                            <div
                                                className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-medium transition-all
                                            ${isFuture
                                                        ? 'bg-gray-50 text-gray-300'
                                                        : isAbsent
                                                            ? 'bg-red-500 text-white shadow-sm shadow-red-200'
                                                            : 'bg-green-100 text-green-700'
                                                    }
                                            ${isToday ? 'ring-2 ring-primary ring-offset-2' : ''}
                                        `}
                                            >
                                                {format(day, 'd')}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
