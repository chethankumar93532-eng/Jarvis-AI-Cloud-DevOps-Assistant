import AICore from "../src/components/core/AICore";
import RadarGrid from "../src/components/core/RadarGrid";
import SystemHealth from "../src/components/dashboard/SystemHealth";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-black text-white">

      <RadarGrid />

      <div className="relative z-10 flex">

        {/* Sidebar */}
        <div className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 p-6">

          <h1 className="text-5xl font-bold text-cyan-400">
            JARVIS
          </h1>

          <p className="text-slate-400 mt-2 mb-10">
            AI Cloud & DevOps Assistant
          </p>

          <div className="space-y-5">

            <div>📊 Dashboard</div>
            <div>🤖 AI Chat</div>
            <div>☁️ Cloud</div>
            <div>⚙️ DevOps</div>
            <div>☸️ Kubernetes</div>
            <div>📈 Monitoring</div>
            <div>🔄 Automation</div>
            <div>🔒 Security</div>
            <div>📑 Reports</div>
            <div>⚙️ Settings</div>

          </div>

        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">

          <h1 className="text-5xl font-bold">
            Hello Chethan 👋
          </h1>

          <p className="text-slate-400 mt-2">
            Welcome to Jarvis Command Center
          </p>

          <AICore />

          <div className="mt-10">
            <SystemHealth />
          </div>

        </div>

      </div>

    </div>
  );
}
