import { useState, useEffect } from "react";
import {
  Sparkles,
  Zap,
  TrendingUp,
  Bot,
  ArrowRight,
  BarChart3,
  Workflow,
  DollarSign,
} from "lucide-react";

export default function HeroSection() {
  const botResponses = [
    {
      id: 1,
      title: "Bottleneck Detected",
      message:
        "📊 Identified a bottleneck in Finance approvals. Automating this step can save ~32% processing time and reduce queue backlog by 45%.",
      icon: <BarChart3 className="w-5 h-5" />,
      color: "from-red-500/20 to-orange-500/20",
      borderColor: "border-red-500/30",
    },
    {
      id: 2,
      title: "Workflow Automated",
      message:
        "⚡ Created automated workflow: Request → Approval → Execution → Report. Estimated time saved: 4.2 hrs/week per team member.",
      icon: <Workflow className="w-5 h-5" />,
      color: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/30",
    },
    {
      id: 3,
      title: "Cost Optimization",
      message:
        "💰 Analysis shows reducing manual tasks can lower operational costs by up to 28% annually while improving accuracy by 99.2%.",
      icon: <DollarSign className="w-5 h-5" />,
      color: "from-emerald-500/20 to-green-500/20",
      borderColor: "border-emerald-500/30",
    },
  ];

  const [activeResponse, setActiveResponse] = useState(0);
  const [messageHistory, setMessageHistory] = useState([
    {
      id: 1,
      text: "👋 Hi! I'm your Operations Assistant. I can help optimize workflows, identify bottlenecks, and automate processes.",
      type: "bot",
      timestamp: "Just now",
    },
  ]);

  const handleActionClick = (index) => {
    setActiveResponse(index);
    const newMessage = {
      id: messageHistory.length + 1,
      text: botResponses[index].message,
      type: "bot",
      timestamp: "Just now",
    };
    setMessageHistory((prev) => [...prev, newMessage]);
  };

  // Auto-cycle through responses
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveResponse((prev) => (prev + 1) % botResponses.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-gray-900 text-white overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-emerald-500/10 border border-blue-500/20">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              AI-Powered Operations Platform
            </span>
          </div>

          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Transform Your
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Operations
              </span>
            </h1>

            <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
              Intelligent automation platform that detects inefficiencies,
              automates workflows, and provides actionable insights—helping
              enterprises scale smarter and faster.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
              <Zap className="w-5 h-5 text-yellow-400" />
              <div>
                <p className="font-semibold">~45% Faster</p>
                <p className="text-sm text-slate-400">Process completion</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="font-semibold">99.2% Accuracy</p>
                <p className="text-sm text-slate-400">Automated workflows</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20">
              <Bot className="w-5 h-5" />
              Ask the Ops Bot
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button className="px-8 py-4 rounded-xl font-semibold text-lg border-2 border-slate-600 hover:border-slate-400 hover:bg-slate-800/30 transition-all duration-300">
              View Case Studies
            </button>
          </div>
        </div>

        {/* RIGHT BOT PANEL */}
        <div className="relative">
          <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-slate-900/50">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-900" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-xl">Operations Assistant</h3>
                  <p className="text-sm text-slate-400">
                    AI-powered workflow optimization
                  </p>
                </div>
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-xs text-emerald-400 font-medium">
                    Online
                  </span>
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="p-6 space-y-4 max-h-[280px] overflow-y-auto">
              {messageHistory.map((msg) => (
                <div key={msg.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <div className="bg-slate-800/50 rounded-xl rounded-tl-none p-4">
                      <p className="text-slate-200">{msg.text}</p>
                    </div>
                    <span className="text-xs text-slate-500 mt-1 block">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="p-6 border-t border-slate-700/50 bg-gradient-to-r from-slate-800/30 to-slate-900/30">
              <h4 className="font-semibold text-slate-300 mb-4">
                Quick Actions
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {botResponses.map((response, index) => (
                  <button
                    key={response.id}
                    onClick={() => handleActionClick(index)}
                    className={`group relative p-4 rounded-xl border ${response.borderColor} ${response.color} hover:scale-[1.02] transition-all duration-300 text-left`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg ${response.color
                          .split(" ")[0]
                          .replace("/20", "/30")}`}
                      >
                        {response.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-white">
                          {response.title}
                        </p>
                        <p className="text-sm text-slate-400 mt-1">
                          Click to analyze
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 ml-auto text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Response Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {botResponses.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveResponse(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === activeResponse
                    ? "w-8 bg-gradient-to-r from-blue-400 to-cyan-400"
                    : "bg-slate-700 hover:bg-slate-600"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
