
import { useState, useEffect } from "react";
import { format, addDays, subDays, isSameDay } from "date-fns";
import { ChevronLeft, ChevronRight, Check, X, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function AttendanceTracker({ maids }) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [attendance, setAttendance] = useState(() => {
        const saved = localStorage.getItem("attendance");
        return saved ? JSON.parse(saved) : {};
    });

    useEffect(() => {
        localStorage.setItem("attendance", JSON.stringify(attendance));
    }, [attendance]);

    const dateKey = format(currentDate, "yyyy-MM-dd");

    const toggleAttendance = (maidId) => {
        setAttendance((prev) => {
            const dayRecords = prev[dateKey] || {};
            const currentStatus = dayRecords[maidId] || "present";
            const newStatus = currentStatus === "present" ? "absent" : "present";

            const newAttendance = {
                ...prev,
                [dateKey]: {
                    ...dayRecords,
                    [maidId]: newStatus,
                },
            };

            // Dispatch event to sync with other components (like CalendarView) if they are listening to storage
            // Ideally should lift state, but this works for simple localized storage updates if we force a re-render
            // For now, simple state is enough since tabs re-mount
            return newAttendance;
        });
    };

    const getStatus = (maidId) => {
        return (attendance[dateKey] && attendance[dateKey][maidId]) || "present";
    };

    const isToday = isSameDay(currentDate, new Date());

    return (
        <div className="space-y-6 pb-20">
            {/* Date Navigation */}
            <div className="glass-card rounded-2xl p-2 flex items-center justify-between shadow-sm/50">
                <button
                    onClick={() => setCurrentDate((d) => subDays(d, 1))}
                    className="p-3 hover:bg-white/80 rounded-xl text-gray-500 transition-colors shadow-sm hover:shadow active:scale-95"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex flex-col items-center">
                    <span className={`text-[10px] uppercase tracking-widest font-bold mb-0.5 ${isToday ? "text-primary" : "text-gray-400"}`}>
                        {isToday ? "Today" : format(currentDate, "EEEE")}
                    </span>
                    <span className="text-lg font-bold text-gray-800 tabular-nums">
                        {format(currentDate, "d MMMM yyyy")}
                    </span>
                </div>

                <button
                    onClick={() => setCurrentDate((d) => addDays(d, 1))}
                    className={`p-3 rounded-xl transition-all shadow-sm hover:shadow active:scale-95 ${isToday ? "opacity-30 cursor-not-allowed bg-gray-50/50" : "hover:bg-white/80 text-gray-500"}`}
                    disabled={isToday}
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>

            {/* Maids List */}
            <div className="space-y-4">
                {!maids.length ? (
                    <div className="text-center py-12 glass rounded-3xl border-dashed border-gray-300">
                        <p className="text-gray-400 font-medium">No staff added yet.</p>
                        <p className="text-xs text-gray-400 mt-1">Go to "Manage" to add someone.</p>
                    </div>
                ) : (
                    maids.map((maid) => {
                        const status = getStatus(maid.id);
                        const isPresent = status === "present";

                        return (
                            <motion.button
                                layout
                                key={maid.id}
                                onClick={() => toggleAttendance(maid.id)}
                                className={`w-full group relative overflow-hidden rounded-3xl p-5 border transition-all duration-300 shadow-sm hover:shadow-md
                    ${isPresent
                                        ? 'bg-white border-transparent'
                                        : 'bg-red-50/80 border-red-100 ring-1 ring-red-100'
                                    }
                `}
                            >
                                <div className="relative z-10 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold transition-colors duration-300 shadow-inner
                            ${isPresent ? 'bg-gray-100 text-gray-600' : 'bg-red-200 text-red-700'}`
                                        }>
                                            {maid.name[0].toUpperCase()}
                                        </div>
                                        <div className="text-left">
                                            <h3 className={`text-lg font-bold leading-tight ${isPresent ? 'text-gray-800' : 'text-red-900'}`}>
                                                {maid.name}
                                            </h3>
                                            <p className={`text-sm font-medium transition-colors ${isPresent ? 'text-green-600' : 'text-red-600'}`}>
                                                {isPresent ? "Marked Present" : "Marked Absent"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 shadow-lg
                         ${isPresent
                                            ? 'bg-green-500 text-white shadow-green-200 rotate-0'
                                            : 'bg-red-500 text-white shadow-red-200 rotate-180'
                                        }`
                                    }>
                                        {isPresent ? <Check className="w-6 h-6" /> : <X className="w-6 h-6" />}
                                    </div>
                                </div>

                                {/* Background Swipe Effect */}
                                <div className={`absolute inset-0 bg-red-100/50 transition-transform duration-500 origin-right ${isPresent ? 'scale-x-0' : 'scale-x-100'}`} />
                            </motion.button>
                        );
                    })
                )}
            </div>
        </div>
    );
}
