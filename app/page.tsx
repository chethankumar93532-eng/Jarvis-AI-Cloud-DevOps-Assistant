export default function Home() {
  return (
    <div className="flex h-screen bg-slate-950 text-white">

      {/* Sidebar */}
      <div className="w-64 bg-slate-900 border-r border-slate-800 p-6">

        <h1 className="text-4xl font-bold text-cyan-400">
          JARVIS
        </h1>

        <p className="text-sm text-slate-400 mb-10">
          AI Cloud & DevOps Assistant
        </p>

        <div className="space-y-5">

          <div className="cursor-pointer hover:text-cyan-400">
            📊 Dashboard
          </div>

          <div className="cursor-pointer hover:text-cyan-400">
            🤖 AI Chat
          </div>

          <div className="cursor-pointer hover:text-cyan-400">
            ☁️ Cloud
          </div>

          <div className="cursor-pointer hover:text-cyan-400">
            ⚙️ DevOps
          </div>

          <div className="cursor-pointer hover:text-cyan-400">
            ☸️ Kubernetes
          </div>

          <div className="cursor-pointer hover:text-cyan-400">
            📈 Monitoring
          </div>

          <div className="cursor-pointer hover:text-cyan-400">
            🔄 Automation
          </div>

          <div className="cursor-pointer hover:text-cyan-400">
            🔒 Security
          </div>

          <div className="cursor-pointer hover:text-cyan-400">
            📑 Reports
          </div>

          <div className="cursor-pointer hover:text-cyan-400">
            ⚙️ Settings
          </div>

        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-auto">

        {/* Top Bar */}
        <div className="flex justify-between items-center mb-8">

          <input
            type="text"
            placeholder="Ask Jarvis anything..."
            className="w-1/2 bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 outline-none"
          />

          <div className="flex gap-5 text-2xl">
            <span>🎤</span>
            <span>🔔</span>
            <span>👤</span>
          </div>

        </div>

        {/* Welcome */}
        <div className="mb-8">

          <h1 className="text-5xl font-bold mb-2">
            Hello Chethan 👋
          </h1>

          <p className="text-slate-400">
            I'm Jarvis, your AI Cloud & DevOps Assistant.
          </p>

        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-4 gap-4 mb-8">

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <h3 className="text-slate-400">AWS Cost</h3>
            <p className="text-4xl font-bold mt-3">$0</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <h3 className="text-slate-400">EC2 Instances</h3>
            <p className="text-4xl font-bold mt-3">0</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <h3 className="text-slate-400">Kubernetes Pods</h3>
            <p className="text-4xl font-bold mt-3">0</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <h3 className="text-slate-400">Alerts</h3>
            <p className="text-4xl font-bold mt-3">0</p>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="mb-8">

          <h2 className="text-2xl font-bold mb-4">
            Quick Actions
          </h2>

          <div className="grid grid-cols-2 gap-4">

            <button className="bg-slate-900 border border-slate-800 p-4 rounded-xl hover:bg-slate-800">
              Show EC2 Instances
            </button>

            <button className="bg-slate-900 border border-slate-800 p-4 rounded-xl hover:bg-slate-800">
              Check Kubernetes Status
            </button>

            <button className="bg-slate-900 border border-slate-800 p-4 rounded-xl hover:bg-slate-800">
              Show AWS Cost
            </button>

            <button className="bg-slate-900 border border-slate-800 p-4 rounded-xl hover:bg-slate-800">
              Analyze Logs
            </button>

          </div>

        </div>

        {/* System Health */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-8">

          <h2 className="text-2xl font-bold mb-4">
            System Health
          </h2>

          <div className="text-green-500 text-6xl font-bold">
            100%
          </div>

          <p className="text-slate-400 mt-2">
            All Systems Operational
          </p>

        </div>

        {/* AI Assistant */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

          <h2 className="text-2xl font-bold mb-4">
            AI Assistant
          </h2>

          <div className="bg-slate-800 p-4 rounded-lg">
            Hello Chethan 👋
            <br />
            What would you like me to help you with today?
          </div>

        </div>

      </div>

    </div>
  );
}