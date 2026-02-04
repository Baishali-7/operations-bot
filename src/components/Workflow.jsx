import { useState } from "react";
import {
  Building2,
  Users,
  FileText,
  Clock,
  DollarSign,
  Zap,
  CheckCircle,
  ArrowDown,
  Sparkles,
  TrendingUp,
  BarChart3,
  Target,
  Shield,
  Calendar,
  FileCheck,
  PieChart,
  ChevronRight,
} from "lucide-react";

const departments = [
  { id: "hr", label: "HR", icon: Users },
  { id: "finance", label: "Finance", icon: DollarSign },
  { id: "operations", label: "Operations", icon: Building2 },
  { id: "sales", label: "Sales", icon: FileText },
];

const taskTypes = [
  { id: "approvals", label: "Approvals" },
  { id: "reporting", label: "Reporting" },
  { id: "scheduling", label: "Scheduling" },
  { id: "compliance", label: "Compliance" },
];

const workflowTemplates = {
  hr: {
    approvals: [
      {
        id: "1",
        label: "Request Submitted",
        duration: "Instant",
        automated: true,
      },
      {
        id: "2",
        label: "Manager Review",
        duration: "2 hours",
        automated: true,
      },
      { id: "3", label: "HR Validation", duration: "30 min", automated: true },
      {
        id: "4",
        label: "Approval Complete",
        duration: "Instant",
        automated: true,
      },
    ],
    reporting: [
      {
        id: "1",
        label: "Data Collection",
        duration: "15 min",
        automated: true,
      },
      {
        id: "2",
        label: "Report Generation",
        duration: "5 min",
        automated: true,
      },
      { id: "3", label: "Distribution", duration: "Instant", automated: true },
    ],
    scheduling: [
      {
        id: "1",
        label: "Availability Check",
        duration: "Instant",
        automated: true,
      },
      { id: "2", label: "Calendar Sync", duration: "Instant", automated: true },
      {
        id: "3",
        label: "Notification Sent",
        duration: "Instant",
        automated: true,
      },
    ],
    compliance: [
      { id: "1", label: "Document Scan", duration: "10 min", automated: true },
      { id: "2", label: "Policy Check", duration: "5 min", automated: true },
      { id: "3", label: "Certification", duration: "2 min", automated: true },
    ],
  },
  finance: {
    approvals: [
      {
        id: "1",
        label: "Invoice Received",
        duration: "Instant",
        automated: true,
      },
      {
        id: "2",
        label: "Amount Validation",
        duration: "1 min",
        automated: true,
      },
      { id: "3", label: "Budget Check", duration: "2 min", automated: true },
      {
        id: "4",
        label: "Payment Scheduled",
        duration: "Instant",
        automated: true,
      },
    ],
    reporting: [
      {
        id: "1",
        label: "Data Aggregation",
        duration: "10 min",
        automated: true,
      },
      { id: "2", label: "Analysis", duration: "5 min", automated: true },
      { id: "3", label: "Visualization", duration: "2 min", automated: true },
    ],
    scheduling: [
      { id: "1", label: "Payment Queue", duration: "Instant", automated: true },
      {
        id: "2",
        label: "Bank Processing",
        duration: "1 hour",
        automated: true,
      },
      { id: "3", label: "Confirmation", duration: "Instant", automated: true },
    ],
    compliance: [
      { id: "1", label: "Audit Trail", duration: "5 min", automated: true },
      {
        id: "2",
        label: "Regulation Check",
        duration: "3 min",
        automated: true,
      },
      { id: "3", label: "Report Filed", duration: "Instant", automated: true },
    ],
  },
  operations: {
    approvals: [
      {
        id: "1",
        label: "Request Logged",
        duration: "Instant",
        automated: true,
      },
      { id: "2", label: "Resource Check", duration: "5 min", automated: true },
      {
        id: "3",
        label: "Approval Routed",
        duration: "30 min",
        automated: true,
      },
      {
        id: "4",
        label: "Execution Started",
        duration: "Instant",
        automated: true,
      },
    ],
    reporting: [
      {
        id: "1",
        label: "Metrics Collected",
        duration: "15 min",
        automated: true,
      },
      { id: "2", label: "KPI Calculation", duration: "5 min", automated: true },
      {
        id: "3",
        label: "Dashboard Update",
        duration: "Instant",
        automated: true,
      },
    ],
    scheduling: [
      {
        id: "1",
        label: "Task Prioritization",
        duration: "2 min",
        automated: true,
      },
      {
        id: "2",
        label: "Resource Allocation",
        duration: "5 min",
        automated: true,
      },
      {
        id: "3",
        label: "Schedule Published",
        duration: "Instant",
        automated: true,
      },
    ],
    compliance: [
      { id: "1", label: "Process Audit", duration: "20 min", automated: true },
      { id: "2", label: "Gap Analysis", duration: "10 min", automated: true },
      { id: "3", label: "Action Plan", duration: "5 min", automated: true },
    ],
  },
  sales: {
    approvals: [
      { id: "1", label: "Quote Generated", duration: "2 min", automated: true },
      {
        id: "2",
        label: "Discount Review",
        duration: "15 min",
        automated: true,
      },
      {
        id: "3",
        label: "Contract Created",
        duration: "5 min",
        automated: true,
      },
      {
        id: "4",
        label: "Sent to Client",
        duration: "Instant",
        automated: true,
      },
    ],
    reporting: [
      { id: "1", label: "CRM Sync", duration: "5 min", automated: true },
      {
        id: "2",
        label: "Pipeline Analysis",
        duration: "3 min",
        automated: true,
      },
      {
        id: "3",
        label: "Forecast Update",
        duration: "Instant",
        automated: true,
      },
    ],
    scheduling: [
      {
        id: "1",
        label: "Lead Assignment",
        duration: "Instant",
        automated: true,
      },
      { id: "2", label: "Follow-up Queue", duration: "1 min", automated: true },
      { id: "3", label: "Reminder Set", duration: "Instant", automated: true },
    ],
    compliance: [
      {
        id: "1",
        label: "Contract Review",
        duration: "10 min",
        automated: true,
      },
      {
        id: "2",
        label: "Terms Validation",
        duration: "5 min",
        automated: true,
      },
      {
        id: "3",
        label: "Approval Logged",
        duration: "Instant",
        automated: true,
      },
    ],
  },
};

const savingsData = {
  hr: {
    approvals: { time: "4.5 hrs/week", cost: "$2,400/mo", efficiency: "73%" },
    reporting: { time: "6 hrs/week", cost: "$1,800/mo", efficiency: "85%" },
    scheduling: { time: "3 hrs/week", cost: "$900/mo", efficiency: "92%" },
    compliance: { time: "8 hrs/week", cost: "$3,200/mo", efficiency: "78%" },
  },
  finance: {
    approvals: { time: "12 hrs/week", cost: "$5,600/mo", efficiency: "81%" },
    reporting: { time: "10 hrs/week", cost: "$4,200/mo", efficiency: "88%" },
    scheduling: { time: "2 hrs/week", cost: "$800/mo", efficiency: "95%" },
    compliance: { time: "15 hrs/week", cost: "$6,400/mo", efficiency: "76%" },
  },
  operations: {
    approvals: { time: "8 hrs/week", cost: "$3,600/mo", efficiency: "79%" },
    reporting: { time: "5 hrs/week", cost: "$2,100/mo", efficiency: "91%" },
    scheduling: { time: "6 hrs/week", cost: "$2,400/mo", efficiency: "87%" },
    compliance: { time: "10 hrs/week", cost: "$4,500/mo", efficiency: "74%" },
  },
  sales: {
    approvals: { time: "7 hrs/week", cost: "$4,200/mo", efficiency: "82%" },
    reporting: { time: "4 hrs/week", cost: "$1,600/mo", efficiency: "89%" },
    scheduling: { time: "5 hrs/week", cost: "$2,000/mo", efficiency: "93%" },
    compliance: { time: "6 hrs/week", cost: "$2,800/mo", efficiency: "77%" },
  },
};

export const WorkflowSimulator = () => {
  const [selectedDept, setSelectedDept] = useState("finance");
  const [selectedTask, setSelectedTask] = useState("approvals");
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);

  const workflow = workflowTemplates[selectedDept][selectedTask];
  const savings = savingsData[selectedDept][selectedTask];

  const runSimulation = () => {
    setIsAnimating(true);
    setActiveStep(0);

    workflow.forEach((_, index) => {
      setTimeout(() => {
        setActiveStep(index);
        if (index === workflow.length - 1) {
          setTimeout(() => setIsAnimating(false), 500);
        }
      }, (index + 1) * 600);
    });
  };

  return (
    <section
      className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-4 sm:px-6 lg:px-8"
      id="workflow"
    >
      {/* Header Section */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Workflow Automation Simulator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how automation transforms your processes and boosts efficiency
            across departments
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">89%</p>
                <p className="text-gray-600">Average Efficiency Gain</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-xl">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">65%</p>
                <p className="text-gray-600">Time Reduction</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">$18K</p>
                <p className="text-gray-600">Monthly Savings Avg.</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 rounded-xl">
                <Shield className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">100%</p>
                <p className="text-gray-600">Compliance Accuracy</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Simulator Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200 mb-12">
          <div className="p-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Left Panel - Controls */}
              <div className="lg:w-2/5">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Configure Your Workflow
                  </h3>
                  <p className="text-gray-600">
                    Select department and task type to simulate automation
                    benefits
                  </p>
                </div>

                {/* Department Selector */}
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Select Department
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {departments.map((dept) => {
                      const Icon = dept.icon;
                      const isSelected = selectedDept === dept.id;
                      return (
                        <button
                          key={dept.id}
                          onClick={() => {
                            setSelectedDept(dept.id);
                            setActiveStep(-1);
                          }}
                          className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-300 ${
                            isSelected
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          <Icon
                            className={`w-6 h-6 mb-2 ${
                              isSelected ? "text-blue-600" : "text-gray-500"
                            }`}
                          />
                          <span
                            className={`text-sm font-medium ${
                              isSelected ? "text-blue-700" : "text-gray-700"
                            }`}
                          >
                            {dept.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Task Type Selector */}
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Select Task Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {taskTypes.map((task) => {
                      const isSelected = selectedTask === task.id;
                      const iconMap = {
                        approvals: FileCheck,
                        reporting: PieChart,
                        scheduling: Calendar,
                        compliance: Shield,
                      };
                      const Icon = iconMap[task.id] || FileCheck;

                      return (
                        <button
                          key={task.id}
                          onClick={() => {
                            setSelectedTask(task.id);
                            setActiveStep(-1);
                          }}
                          className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-300 ${
                            isSelected
                              ? "border-indigo-500 bg-indigo-50"
                              : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          <Icon
                            className={`w-6 h-6 mb-2 ${
                              isSelected ? "text-indigo-600" : "text-gray-500"
                            }`}
                          />
                          <span
                            className={`text-sm font-medium ${
                              isSelected ? "text-indigo-700" : "text-gray-700"
                            }`}
                          >
                            {task.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Run Button */}
                <button
                  onClick={runSimulation}
                  disabled={isAnimating}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                >
                  {isAnimating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Running Simulation...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5" />
                      <span>Run Automation Simulation</span>
                    </>
                  )}
                </button>
              </div>

              {/* Right Panel - Visualization */}
              <div className="lg:w-3/5">
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">
                        Automation Workflow
                      </h4>
                      <p className="text-sm text-gray-600">
                        Step-by-step process visualization
                      </p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 rounded-full">
                      <Sparkles className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-700">
                        Fully Automated
                      </span>
                    </div>
                  </div>

                  {/* Workflow Steps */}
                  <div className="space-y-4">
                    {workflow.map((step, index) => (
                      <div key={step.id} className="relative">
                        <div
                          className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-500 ${
                            activeStep >= index
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-200 bg-white"
                          }`}
                        >
                          <div
                            className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                              activeStep >= index
                                ? "bg-gradient-to-r from-blue-500 to-indigo-600"
                                : "bg-gray-100"
                            }`}
                          >
                            {activeStep >= index ? (
                              <CheckCircle className="w-5 h-5 text-white" />
                            ) : (
                              <span className="text-sm font-bold text-gray-500">
                                {index + 1}
                              </span>
                            )}
                          </div>
                          <div className="flex-1">
                            <h5 className="font-semibold text-gray-900">
                              {step.label}
                            </h5>
                            <div className="flex items-center gap-2 mt-1">
                              <Clock className="w-4 h-4 text-gray-400" />
                              <span className="text-sm text-gray-600">
                                {step.duration}
                              </span>
                            </div>
                          </div>
                          {step.automated && (
                            <div className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full">
                              <Sparkles className="w-3.5 h-3.5 text-green-600" />
                              <span className="text-xs font-medium text-green-700">
                                Auto
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Connector Line */}
                        {index < workflow.length - 1 && (
                          <div className="absolute left-5 top-full w-0.5 h-6 bg-gray-200 ml-5">
                            <div
                              className={`w-0.5 h-0 transition-all duration-500 ${
                                activeStep > index ? "h-6 bg-blue-500" : ""
                              }`}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Results Cards */}
                  <div className="grid grid-cols-3 gap-4 mt-8">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center border border-blue-200">
                      <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                      <p className="text-xl font-bold text-gray-900">
                        {savings.time}
                      </p>
                      <p className="text-xs text-gray-600 font-medium">
                        Time Saved
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 text-center border border-green-200">
                      <DollarSign className="w-6 h-6 text-green-600 mx-auto mb-2" />
                      <p className="text-xl font-bold text-gray-900">
                        {savings.cost}
                      </p>
                      <p className="text-xs text-gray-600 font-medium">
                        Cost Reduction
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 text-center border border-purple-200">
                      <Zap className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                      <p className="text-xl font-bold text-gray-900">
                        {savings.efficiency}
                      </p>
                      <p className="text-xs text-gray-600 font-medium">
                        Efficiency Gain
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSimulator;
