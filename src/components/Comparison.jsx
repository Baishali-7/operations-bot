import { useState } from "react";
import {
  Bot,
  CheckCircle,
  XCircle,
  Minus,
  MessageSquare,
  Sparkles,
  Zap,
  TrendingUp,
  Target,
  Clock,
  Users,
} from "lucide-react";

const comparisons = [
  {
    feature: "AI-Powered Decision Making",
    opsBot: "yes",
    bpm: "partial",
    rpa: "no",
  },
  { feature: "Natural Language Commands", opsBot: "yes", bpm: "no", rpa: "no" },
  {
    feature: "Real-Time Analytics",
    opsBot: "yes",
    bpm: "partial",
    rpa: "partial",
  },
  { feature: "Self-Optimizing Workflows", opsBot: "yes", bpm: "no", rpa: "no" },
  { feature: "Zero-Code Setup", opsBot: "yes", bpm: "partial", rpa: "no" },
  {
    feature: "Cross-Department Integration",
    opsBot: "yes",
    bpm: "yes",
    rpa: "partial",
  },
  {
    feature: "Predictive Bottleneck Detection",
    opsBot: "yes",
    bpm: "no",
    rpa: "no",
  },
  { feature: "Instant Deployment", opsBot: "yes", bpm: "no", rpa: "no" },
  { feature: "Learning & Adaptation", opsBot: "yes", bpm: "no", rpa: "no" },
  {
    feature: "Human-in-the-Loop Approval",
    opsBot: "yes",
    bpm: "yes",
    rpa: "partial",
  },
  {
    feature: "Cloud-Native Architecture",
    opsBot: "yes",
    bpm: "partial",
    rpa: "partial",
  },
  { feature: "API-First Integration", opsBot: "yes", bpm: "yes", rpa: "no" },
];

const StatusIcon = ({ status, className = "" }) => {
  switch (status) {
    case "yes":
      return <CheckCircle className={`w-5 h-5 text-green-500 ${className}`} />;
    case "partial":
      return <Minus className={`w-5 h-5 text-yellow-500 ${className}`} />;
    case "no":
      return <XCircle className={`w-5 h-5 text-red-400 ${className}`} />;
  }
};

const botQuestions = [
  "How does this compare to traditional BPM?",
  "What makes AI automation different?",
  "Show me implementation timeline",
  "What about security?",
  "How easy is it to scale?",
];

const botResponses = {
  "How does this compare to traditional BPM?":
    "Unlike traditional BPM that requires extensive configuration and coding, Operations Bot uses AI to understand your processes naturally. BPM tools take 3-6 months to implement; we're live in days. Our AI continuously optimizes workflows, while BPM requires manual adjustments.",
  "What makes AI automation different?":
    "Traditional RPA mimics human clicks — it's brittle and breaks when UIs change. Our AI understands intent and context. When a form field moves, RPA fails. Operations Bot adapts automatically. Plus, we handle unstructured decisions that RPA simply can't process.",
  "Show me implementation timeline":
    "📅 **Implementation Timeline:**\n\n**Day 1-2:** Discovery & Integration\n**Day 3-5:** Workflow Mapping\n**Day 6-7:** Testing & Go-Live\n\nCompare this to 3-6 months for BPM platforms and 2-3 months for RPA tools. We move fast because AI does the heavy lifting.",
  "What about security?":
    "🔒 **Enterprise-Grade Security:**\n\n• SOC 2 Type II compliant\n• End-to-end encryption\n• Role-based access control\n• Audit logging for all actions\n• GDPR & CCPA compliant\n\nUnlike RPA which often stores credentials insecurely, we use zero-knowledge architecture.",
  "How easy is it to scale?":
    "🚀 **Effortless Scaling:**\n\n• Start with one department, expand company-wide\n• AI learns from each department to improve others\n• No performance degradation at scale\n• Cost scales linearly with usage\n• Single dashboard for all automations",
};

export const CompetitiveComparison = () => {
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [isTyping, setIsTyping] = useState(false);

  const handleQuestion = (question) => {
    setIsTyping(true);
    setActiveQuestion(null);

    setTimeout(() => {
      setActiveQuestion(question);
      setIsTyping(false);
    }, 800);
  };

  return (
    <section
      className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-16 px-4 sm:px-6 lg:px-8"
      id="comparison"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Why Operations Bot Stands Out
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Compare AI-powered automation with traditional solutions
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">90% Faster</p>
                <p className="text-gray-600">Implementation Time</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">3x ROI</p>
                <p className="text-gray-600">Average in 6 Months</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">Zero</p>
                <p className="text-gray-600">Coding Required</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 rounded-xl">
                <Zap className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">24/7</p>
                <p className="text-gray-600">AI Monitoring</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Comparison */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200 mb-12">
          <div className="p-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600" />

          <div className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Feature Comparison Matrix
              </h2>
              <p className="text-gray-600">
                See how Operations Bot outperforms traditional automation tools
              </p>
            </div>

            {/* Comparison Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left p-6 font-semibold text-gray-700 bg-gray-50 rounded-l-xl">
                      <span className="text-lg">Feature / Capability</span>
                      <p className="text-sm text-gray-500 font-normal mt-1">
                        What each platform can do
                      </p>
                    </th>
                    <th className="text-center p-6 font-semibold bg-gradient-to-b from-blue-50 to-blue-100">
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-lg text-gray-900">
                          Operations Bot
                        </span>
                        <span className="text-sm text-blue-600 font-medium">
                          AI-Powered
                        </span>
                      </div>
                    </th>
                    <th className="text-center p-6 font-semibold bg-gray-50">
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-lg text-gray-900">
                          Traditional BPM
                        </span>
                        <span className="text-sm text-gray-500 font-medium">
                          Rule-Based
                        </span>
                      </div>
                    </th>
                    <th className="text-center p-6 font-semibold bg-gray-50 rounded-r-xl">
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-lg text-gray-900">RPA Tools</span>
                        <span className="text-sm text-gray-500 font-medium">
                          Screen Scraping
                        </span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((item, index) => (
                    <tr
                      key={index}
                      className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                        index % 2 === 0 ? "bg-gray-50/50" : "bg-white"
                      }`}
                    >
                      <td className="p-6 text-gray-800 font-medium">
                        <div className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-100 to-indigo-100">
                            <span className="text-sm font-bold text-blue-600">
                              {index + 1}
                            </span>
                          </div>
                          {item.feature}
                        </div>
                      </td>
                      <td className="p-6 text-center">
                        <div className="flex justify-center">
                          <StatusIcon status={item.opsBot} />
                          {item.opsBot === "yes" && (
                            <span className="ml-2 text-sm font-medium text-green-600 hidden lg:inline">
                              Full Support
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-6 text-center">
                        <div className="flex justify-center">
                          <StatusIcon status={item.bpm} />
                          {item.bpm === "partial" && (
                            <span className="ml-2 text-sm font-medium text-yellow-600 hidden lg:inline">
                              Limited
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-6 text-center">
                        <div className="flex justify-center">
                          <StatusIcon status={item.rpa} />
                          {item.rpa === "no" && (
                            <span className="ml-2 text-sm font-medium text-red-500 hidden lg:inline">
                              Not Available
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-6 mt-8 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-sm text-gray-600">Full Support</span>
              </div>
              <div className="flex items-center gap-2">
                <Minus className="w-5 h-5 text-yellow-500" />
                <span className="text-sm text-gray-600">Partial/Limited</span>
              </div>
              <div className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-400" />
                <span className="text-sm text-gray-600" id="chat">
                  Not Available
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Assistant Section */}
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl border border-gray-200 p-8 mb-12 ">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left - Assistant UI */}
            <div className="lg:pr-8 lg:border-r lg:border-gray-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                  <MessageSquare className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    AI Assistant
                  </h3>
                  <p className="text-gray-600">
                    Get personalized answers about automation
                  </p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <p className="text-gray-700 font-medium">Ask a question:</p>
                <div className="flex flex-wrap gap-2">
                  {botQuestions.map((q, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuestion(q)}
                      className="px-4 py-2.5 text-sm font-medium rounded-xl border border-gray-300 bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all duration-300 shadow-sm hover:shadow"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Typing Indicator */}
              {isTyping && (
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-400 to-indigo-500 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex gap-1 py-2">
                        <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" />
                        <span
                          className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        />
                        <span
                          className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        />
                      </div>
                      <p className="text-sm text-blue-600 font-medium">
                        AI is thinking...
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right - Response Area */}
            <div>
              <div className="mb-6">
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  AI-Powered Insights
                </h4>
                <p className="text-gray-600">
                  Get detailed comparisons and implementation guidance
                </p>
              </div>

              {activeQuestion && (
                <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-6 border border-blue-100 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 mb-2">
                        {activeQuestion}
                      </p>
                      <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                          {botResponses[activeQuestion]}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Default State */}
              {!activeQuestion && !isTyping && (
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 flex items-center justify-center">
                    <Bot className="w-8 h-8 text-indigo-600" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Ask About Any Comparison
                  </h4>
                  <p className="text-gray-600 mb-4">
                    Click any question on the left to see detailed AI-powered
                    analysis
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                    <Sparkles className="w-4 h-4" />
                    AI responses update in real-time
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompetitiveComparison;
