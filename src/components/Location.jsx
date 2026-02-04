import { Globe2, CheckCircle, Shield, Zap, Server, Users } from "lucide-react";

export const InfrastructureSection = () => {
  const nodes = [
    { region: "US-East", status: "active", latency: "12ms", capacity: "98%" },
    { region: "EU-West", status: "active", latency: "24ms", capacity: "92%" },
    { region: "APAC", status: "active", latency: "45ms", capacity: "85%" },
    { region: "US-West", status: "active", latency: "18ms", capacity: "88%" },
    { region: "EU-North", status: "standby", latency: "31ms", capacity: "0%" },
    { region: "SA", status: "active", latency: "52ms", capacity: "78%" },
  ];

  const features = [
    { icon: Shield, text: "99.99% uptime SLA" },
    { icon: Zap, text: "Auto-scaling to millions of workflows" },
    { icon: Globe2, text: "Global data residency compliance" },
    { icon: Server, text: "Zero-downtime deployments" },
    { icon: Users, text: "Enterprise-grade security" },
    { icon: CheckCircle, text: "Disaster recovery built-in" },
  ];

  return (
    <section
      className="relative py-24 bg-gradient-to-b from-slate-900 to-slate-950"
      id="location"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
              <Globe2 className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-400">
                Global Infrastructure
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Built for the{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Modern Enterprise
              </span>
            </h2>

            <p className="text-xl text-slate-300 leading-relaxed">
              A distributed, resilient infrastructure that delivers
              enterprise-grade performance and reliability across every region.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-slate-600/70 transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-blue-500/10">
                      <Icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <span className="text-white font-medium text-sm">
                      {feature.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right - Globe Visualization */}
          <div className="relative">
            {/* Globe Background */}
            <div className="relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-8 shadow-2xl">
              {/* Globe Icon */}
              <div className="absolute top-8 right-8 opacity-10">
                <Globe2 className="w-24 h-24 text-blue-400" />
              </div>

              {/* Stats Header */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Live Infrastructure
                </h3>
                <p className="text-slate-400">Real-time global node status</p>
              </div>

              {/* Nodes Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {nodes.map((node) => (
                  <div
                    key={node.region}
                    className={`p-4 rounded-xl border transition-all duration-300 hover:scale-[1.02] ${
                      node.status === "active"
                        ? "bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/30 hover:border-blue-400/50"
                        : "bg-slate-800/30 border-slate-700/50"
                    }`}
                  >
                    {/* Status Indicator */}
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          node.status === "active"
                            ? "bg-green-400 animate-pulse"
                            : "bg-slate-500"
                        }`}
                      />
                      <span
                        className={`text-xs font-medium ${
                          node.status === "active"
                            ? "text-green-400"
                            : "text-slate-500"
                        }`}
                      >
                        {node.status === "active" ? "LIVE" : "STANDBY"}
                      </span>
                    </div>

                    {/* Region Name */}
                    <h4 className="text-lg font-bold text-white mb-1">
                      {node.region}
                    </h4>

                    {/* Metrics */}
                    <div className="space-y-2 mt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400">Latency</span>
                        <span className="text-sm font-semibold text-white">
                          {node.latency}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400">Capacity</span>
                        <span className="text-sm font-semibold text-white">
                          {node.capacity}
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    {node.status === "active" && (
                      <div className="mt-3">
                        <div className="h-1 w-full bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                            style={{ width: node.capacity }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="mt-8 pt-6 border-t border-slate-700/50">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-slate-300">Active</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-slate-500" />
                      <span className="text-slate-300">Standby</span>
                    </div>
                  </div>
                  <div className="text-slate-400">
                    <span className="text-green-400 font-semibold">6</span>{" "}
                    nodes online
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-6 -right-6 p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-sm border border-blue-500/20">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">99.99%</div>
                <div className="text-sm text-blue-400 font-medium">
                  Uptime SLA
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-20 pt-12 border-t border-slate-700/50">
          <p className="text-center text-slate-400 mb-8">
            Trusted by industry leaders
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "SOC 2 Type II",
              "GDPR Compliant",
              "ISO 27001",
              "HIPAA Ready",
            ].map((badge) => (
              <div key={badge} className="text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/30 border border-slate-700/50">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm text-white font-medium">
                    {badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
