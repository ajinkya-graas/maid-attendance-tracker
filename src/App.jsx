
import { useState, useEffect } from "react";
import { Users, CalendarCheck, CalendarDays, Home } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MaidManager from "./components/MaidManager";
import AttendanceTracker from "./components/AttendanceTracker";
import CalendarView from "./components/CalendarView";

function App() {
  const [activeTab, setActiveTab] = useState("attendance");
  const [maids, setMaids] = useState(() => {
    const saved = localStorage.getItem("maids");
    return saved ? JSON.parse(saved) : [];
  });

  const [attendanceRecords, setAttendanceRecords] = useState(() => {
    const saved = localStorage.getItem("attendance");
    return saved ? JSON.parse(saved) : {};
  });

  // Sync maids to local storage
  useEffect(() => {
    localStorage.setItem("maids", JSON.stringify(maids));
  }, [maids]);

  // Sync attendance to local storage is handled by children or here if we lift state up completely
  // Currently, AttendanceTracker manages its own state, let's lift it to sync with CalendarView
  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem("attendance");
      if (saved) setAttendanceRecords(JSON.parse(saved));
    };

    // Listen for custom event or storage event if needed, but for now passing updater down
    // Actually, easiest way is to let AttendanceTracker update LS, and we read it.
    // But to keep sync, we should lift state.
  }, []);

  const addMaid = (name) => {
    const newMaid = { id: Date.now().toString(), name };
    setMaids([...maids, newMaid]);
  };

  const removeMaid = (id) => {
    setMaids(maids.filter((maid) => maid.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto relative overflow-hidden bg-gray-50/50">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-50/80 to-transparent -z-10" />

      {/* Header */}
      <header className="px-6 py-6 sticky top-0 z-20 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="bg-primary shadow-lg shadow-primary/20 p-2.5 rounded-2xl">
            <Home className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight leading-none">HomeHelper</h1>
            <p className="text-xs text-gray-400 font-medium mt-0.5">Manage your home staff</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pb-24 overflow-y-auto no-scrollbar">
        <AnimatePresence mode="wait">
          {activeTab === "attendance" && (
            <motion.div
              key="attendance"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              <AttendanceTracker maids={maids} />
            </motion.div>
          )}

          {activeTab === "calendar" && (
            <motion.div
              key="calendar"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              <CalendarView maids={maids} attendance={JSON.parse(localStorage.getItem("attendance") || '{}')} />
            </motion.div>
          )}

          {activeTab === "maids" && (
            <motion.div
              key="maids"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              <MaidManager maids={maids} onAdd={addMaid} onDelete={removeMaid} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-6 left-0 right-0 max-w-md mx-auto px-4 z-30">
        <nav className="glass p-2 rounded-3xl flex justify-between items-center shadow-xl shadow-gray-200/50 ring-1 ring-white/50">
          {[
            { id: 'attendance', icon: CalendarCheck, label: 'Today' },
            { id: 'calendar', icon: CalendarDays, label: 'History' },
            { id: 'maids', icon: Users, label: 'Staff' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl transition-all duration-300 relative overflow-hidden ${activeTab === tab.id
                  ? "text-primary bg-primary/10 shadow-inner font-semibold"
                  : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
                }`}
            >
              <tab.icon className={`w-5 h-5 relative z-10 ${activeTab === tab.id ? "stroke-[2.5px]" : "stroke-2"}`} />
              {activeTab === tab.id && (
                <motion.span
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "auto", opacity: 1 }}
                  className="text-sm relative z-10"
                >
                  {tab.label}
                </motion.span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default App;
