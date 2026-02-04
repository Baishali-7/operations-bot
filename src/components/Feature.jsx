import {
  Bot,
  Zap,
  BarChart3,
  Shield,
  Cpu,
  Globe,
  Clock,
  Users,
} from "lucide-react";

export const FeaturesSection = () => {
  const features = [
    {
      icon: Bot,
      title: "AI Command Center",
      description:
        "Natural language interface to control all operations with intuitive commands and real-time execution.",
      gradient: "from-blue-500 to-cyan-400",
      stats: "99% accuracy",
      delay: "0",
    },
    {
      icon: Zap,
      title: "Instant Automation",
      description:
        "Deploy sophisticated workflows in minutes with zero coding. Visual builder with drag-and-drop simplicity.",
      gradient: "from-purple-500 to-pink-400",
      stats: "10x faster deployment",
      delay: "100",
    },
    {
      icon: BarChart3,
      title: "Predictive Analytics",
      description:
        "Live intelligence dashboards with AI-powered insights, anomaly detection, and trend forecasting.",
      gradient: "from-emerald-500 to-teal-400",
      stats: "Real-time monitoring",
      delay: "200",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Enterprise-grade protection with SOC 2 compliance, end-to-end encryption, and complete audit trails.",
      gradient: "from-amber-500 to-orange-400",
      stats: "Zero incidents",
      delay: "300",
    },
    {
      icon: Cpu,
      title: "Smart Integration",
      description:
        "Seamlessly connect with 500+ tools. API-first architecture with bi-directional data sync.",
      gradient: "from-violet-500 to-purple-400",
      stats: "500+ integrations",
      delay: "0",
    },
    {
      icon: Globe,
      title: "Global Scale",
      description:
        "Multi-region deployment with 99.9% uptime SLA. Handle millions of transactions effortlessly.",
      gradient: "from-cyan-500 to-blue-400",
      stats: "99.9% uptime",
      delay: "100",
    },
    {
      icon: Clock,
      title: "24/7 Operations",
      description:
        "Round-the-clock automated monitoring and alerting. Never miss a critical business event.",
      gradient: "from-rose-500 to-pink-400",
      stats: "24/7 monitoring",
      delay: "200",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description:
        "Role-based permissions, shared workflows, and collaborative editing for distributed teams.",
      gradient: "from-green-500 to-emerald-400",
      stats: "Unlimited users",
      delay: "300",
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden" id="feature">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900" />

      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px),
                           linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 mb-6">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Platform Capabilities
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Engineered for{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Modern Operations
            </span>
          </h2>

          <p className="text-xl text-slate-300 leading-relaxed">
            A complete platform that automates, monitors, and optimizes every
            aspect of your business processes with enterprise-grade reliability.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group relative"
                style={{ animationDelay: `${feature.delay}ms` }}
              >
                {/* Glow effect */}
                <div
                  className="absolute -inset-0.5 bg-gradient-to-br rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${
                      feature.gradient.includes("blue")
                        ? "#3b82f6"
                        : feature.gradient.includes("purple")
                        ? "#8b5cf6"
                        : feature.gradient.includes("emerald")
                        ? "#10b981"
                        : feature.gradient.includes("amber")
                        ? "#f59e0b"
                        : feature.gradient.includes("violet")
                        ? "#8b5cf6"
                        : feature.gradient.includes("cyan")
                        ? "#06b6d4"
                        : feature.gradient.includes("rose")
                        ? "#f43f5e"
                        : "#22c55e"
                    }, transparent)`,
                  }}
                />

                {/* Feature Card */}
                <div className="relative h-full bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 transition-all duration-500 group-hover:border-slate-600/70 group-hover:translate-y-[-8px] group-hover:shadow-2xl group-hover:shadow-slate-900/30">
                  {/* Icon with gradient background */}
                  <div className="relative mb-6">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-xl opacity-20 blur-md`}
                    />
                    <div
                      className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 group-hover:bg-clip-text">
                    {feature.title}
                  </h3>

                  <p className="text-slate-300 mb-4 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Stats Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 group-hover:border-slate-600/70">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 animate-pulse" />
                    <span className="text-sm font-medium text-slate-300">
                      {feature.stats}
                    </span>
                  </div>

                  {/* Hover Arrow */}
                  <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700/50 to-slate-800/50 flex items-center justify-center border border-slate-600/50">
                      <div className="w-4 h-4 text-slate-400">→</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
