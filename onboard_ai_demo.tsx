// import React, { useState } from 'react';
import { useState } from 'react';
import { CheckCircle, Circle, Lock, Play, Brain, Target, Zap, TrendingUp, Award, Users, Code, Server, Layers, Database, GitBranch } from 'lucide-react';

const OnboardAIDemo = () => {
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [activeTab, setActiveTab] = useState('teaching');

  const levels = [
    {
      id: 1,
      title: "Repository Overview",
      status: "completed",
      score: 100,
      duration: "1 day",
      modules: 5,
      icon: GitBranch,
      description: "Understanding project structure, architecture, and coding standards"
    },
    {
      id: 2,
      title: "System Setup & Environment",
      status: "current",
      score: 75,
      duration: "In Progress",
      modules: 4,
      icon: Server,
      description: "Local development setup, dependencies, and configuration"
    },
    {
      id: 3,
      title: "API Layer Understanding",
      status: "locked",
      score: 0,
      duration: "2 days",
      modules: 6,
      icon: Layers,
      description: "RESTful APIs, GraphQL endpoints, and authentication flow"
    },
    {
      id: 4,
      title: "Core Services & Modules",
      status: "locked",
      score: 0,
      duration: "3 days",
      modules: 8,
      icon: Database,
      description: "Business logic, data models, and service integrations"
    },
    {
      id: 5,
      title: "Advanced Patterns & Best Practices",
      status: "locked",
      score: 0,
      duration: "2 days",
      modules: 5,
      icon: Award,
      description: "Design patterns, testing strategies, and deployment"
    }
  ];

  const teachingContent = {
    1: {
      concept: "Repository Overview",
      progress: 100,
      currentStep: "Project Directory Layout",
      aiInsight: "You've completed the overview! Your engagement with documentation was excellent. Ready to move to hands-on setup.",
      description: "This repository develops a comprehensive Library Management System designed to empower librarians with digital tools for efficient management of library resources and services. The system streamlines daily library operations, from cataloging books and registering members to managing book issuance and returns, all while providing real-time insights into library activity.\n\nThe core workflow for a Librarian begins with populating the library catalog. This can be achieved either by adding new books manually, where details like title, author, and initial stock are entered, or by leveraging external resources through the import books functionality. This import process involves searching external APIs for books to import, collecting the import book data, and allowing the Librarian to delete books from the import list before finally saving all imported books to the database, ensuring a rich and diverse collection. Concurrently, the Librarian can add new members to the system, capturing their essential details and validating their format (e.g., validating email format, validating phone format) to enable borrowing privileges.\n\nOnce books and members are registered, the Librarian actively manages these resources. They can view all books and view all members through dedicated interfaces, utilizing search functionalities to quickly locate specific items or individuals by title, author, or name. The system supports editing book information (including stock adjustments) and editing member details to keep records up-to-date. Should a book be removed from circulation or a member depart, the Librarian can easily delete books and delete members from the system, ensuring data accuracy. The system also provides detailed views for individual books and members, accessible directly from lists or transaction records.\n\nThe central function of the library, book issuance, is systematically handled. A Librarian initiates the process by navigating to the issue book interface, then searching for the desired book for issue and searching for the borrowing member for issue. The system intelligently performs an issue book debt check for the member and checks book stock availability before allowing the Librarian to confirm the book issue, generating a transaction record. When books are returned, the Librarian uses the manage transaction feature, which facilitates the recording of the return and calculates any applicable rent.\n\nFor operational oversight, the Librarian can access the dashboard, which provides a real-time summary of key metrics such as borrowed books, total books, total members, current month's rent, and recent transactions. Furthermore, a comprehensive transactions list allows for reviewing all borrowing and return activities, with search capabilities to filter by member name or ID. The system also supports various user interface interactions like toggling navigation elements (sidebar, navbar), clearing validation messages, and dismissing alert messages to ensure a smooth and intuitive user experience throughout these operations.",
      examples: [
        { type: "/src", description: "Source Code", icon: "📁", confidence: 100 },
        { type: "/docs", description: "Documentation", icon: "📚", confidence: 100 },
        { type: "/tests", description: "Test Suites", icon: "🧪", confidence: 100 }
      ],
      codeSnippet: `project-root/
├── src/
│   ├── api/
│   ├── services/
│   ├── models/
│   └── utils/
├── tests/
├── docs/
└── config/`
    },
    2: {
      concept: "Environment Setup & Dependencies",
      progress: 75,
      currentStep: "Docker Configuration",
      aiInsight: "You're progressing well with system setup. You've mastered dependency installation but need practice with Docker networking.",
      examples: [
        { type: "Node.js", description: "v18.x LTS", icon: "🟢", confidence: 100 },
        { type: "Docker", description: "Container Setup", icon: "🐳", confidence: 65 },
        { type: "PostgreSQL", description: "Database", icon: "🐘", confidence: 85 }
      ],
      codeSnippet: `# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Start services
docker-compose up -d

# Run migrations
npm run migrate`
    }
  };

  const validationData = {
    tasksCompleted: 15,
    tasksTotal: 20,
    accuracy: 87,
    recentTests: [
      { name: "Code Structure Quiz", score: 95, status: "passed", module: "Repo Overview" },
      { name: "Dependency Setup Task", score: 82, status: "passed", module: "System Setup" },
      { name: "Docker Network Config", score: 68, status: "review", module: "System Setup" }
    ]
  };

  const adaptationMetrics = {
    learningVelocity: "Fast",
    preferredStyle: "Code-first + Documentation",
    strugglingAreas: ["Docker Networking", "Environment Variables"],
    recommendations: [
      "Interactive Docker tutorial with real-time feedback",
      "Video walkthrough of complete setup process",
      "Pair programming session with senior developer",
      "Additional resources on container orchestration"
    ],
    nextSuggestion: "Since you're strong with Node.js, let's focus on mastering Docker before moving to APIs"
  };

  const currentContent = teachingContent[levels[selectedLevel].id] || teachingContent[2];

  const StatusIcon = ({ status }) => {
    if (status === "completed") return <CheckCircle className="w-6 h-6 text-emerald-400" />;
    if (status === "current") return <Play className="w-6 h-6 text-cyan-400 animate-pulse" />;
    return <Lock className="w-6 h-6 text-gray-600" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Onboard AI - Developer Portal
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-800/50 px-4 py-2 rounded-full border border-cyan-500/30">
              <Users className="w-5 h-5 text-cyan-400" />
              <span className="text-sm">Developer: Sarah Kumar</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-800/50 px-4 py-2 rounded-full border border-purple-500/30">
              <Code className="w-5 h-5 text-purple-400" />
              <span className="text-sm">Repo: logistics-platform</span>
            </div>
          </div>
        </div>
        <p className="text-slate-400">AI-Powered Repository Onboarding System</p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left Panel - Level Progression */}
        <div className="col-span-4 space-y-4">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Target className="w-6 h-6 text-cyan-400" />
              Onboarding Path
            </h2>
            
            <div className="space-y-3">
              {levels.map((level, idx) => {
                const IconComponent = level.icon;
                return (
                  <div
                    key={level.id}
                    onClick={() => level.status !== "locked" && setSelectedLevel(idx)}
                    className={`relative p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                      selectedLevel === idx
                        ? 'bg-gradient-to-r from-cyan-600/30 to-purple-600/30 border-2 border-cyan-400 scale-105'
                        : level.status === "locked"
                        ? 'bg-slate-900/50 border border-slate-700 opacity-50 cursor-not-allowed'
                        : 'bg-slate-900/50 border border-slate-700 hover:border-cyan-500/50'
                    }`}
                  >
                    {/* Connector Line */}
                    {idx < levels.length - 1 && (
                      <div className={`absolute left-8 top-full h-3 w-0.5 ${
                        level.status === "completed" ? 'bg-emerald-400' : 'bg-slate-700'
                      }`} />
                    )}
                    
                    <div className="flex items-start gap-3">
                      <StatusIcon status={level.status} />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-sm">{level.title}</h3>
                          <IconComponent className="w-4 h-4 text-purple-400" />
                        </div>
                        <p className="text-xs text-slate-400 mb-2">{level.description}</p>
                        <div className="flex items-center gap-3 text-xs text-slate-400">
                          <span>{level.modules} modules</span>
                          <span>•</span>
                          <span>{level.duration}</span>
                        </div>
                        {level.status !== "locked" && (
                          <div className="mt-2 flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                  level.status === "completed"
                                    ? 'bg-emerald-400'
                                    : 'bg-cyan-400'
                                }`}
                                style={{ width: `${level.score}%` }}
                              />
                            </div>
                            <span className="text-xs font-semibold text-cyan-400">
                              {level.score}%
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Overall Progress */}
            <div className="mt-6 p-4 bg-gradient-to-br from-purple-900/30 to-cyan-900/30 rounded-xl border border-purple-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold">Overall Progress</span>
                <span className="text-2xl font-bold text-cyan-400">44%</span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full" style={{ width: '44%' }} />
              </div>
              <div className="mt-3 text-xs text-slate-400">
                Estimated completion: 6 days remaining
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Agentic Teaching, Validation, Adaptation */}
        <div className="col-span-8 space-y-4">
          {/* Tab Navigation */}
          <div className="flex gap-2 bg-slate-800/50 backdrop-blur-sm rounded-xl p-2 border border-slate-700/50">
            {['teaching', 'validation', 'adaptation'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-cyan-600 to-purple-600 text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-2xl min-h-[600px]">
            {activeTab === 'teaching' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold mb-2">{currentContent.concept}</h2>
                  <p className="text-slate-400">{currentContent.currentStep}</p>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold">Module Progress</span>
                    <span className="text-sm text-cyan-400">{currentContent.progress}%</span>
                  </div>
                  <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full transition-all duration-500"
                      style={{ width: `${currentContent.progress}%` }}
                    />
                  </div>
                </div>

                {/* AI Insight */}
                <div className="bg-gradient-to-br from-purple-900/40 to-cyan-900/40 rounded-xl p-5 border border-purple-500/30">
                  <div className="flex items-start gap-3">
                    <Brain className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-2 text-purple-300">AI Insight</h3>
                      <p className="text-sm text-slate-300">{currentContent.aiInsight}</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                {currentContent.description && (
                  <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700">
                    <div className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <h3 className="font-semibold mb-2 text-cyan-300">System Overview</h3>
                        <p className="text-sm text-slate-300 whitespace-pre-line">{currentContent.description}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Code Snippet */}
                <div className="bg-slate-900/80 rounded-xl p-5 border border-slate-700">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm flex items-center gap-2">
                      <Code className="w-4 h-4 text-cyan-400" />
                      Directory Layout
                    </h3>
                    <button className="text-xs px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all">
                      Copy
                    </button>
                  </div>
                  <pre className="text-sm text-cyan-300 font-mono overflow-x-auto">
                    <code>{currentContent.codeSnippet}</code>
                  </pre>
                </div>

                {/* Key Concepts Grid */}
                <div>
                  <h3 className="font-semibold mb-4 text-lg">Key Components</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {currentContent.examples.map((example, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-900/50 rounded-xl p-4 border border-slate-700 hover:border-cyan-500/50 transition-all cursor-pointer group"
                      >
                        <div className="text-5xl mb-3 text-center group-hover:scale-110 transition-transform">
                          {example.icon}
                        </div>
                        <div className="space-y-2">
                          <div className="font-semibold text-sm text-center">{example.type}</div>
                          <div className="text-xs text-slate-400 text-center">{example.description}</div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-cyan-400 rounded-full"
                                style={{ width: `${example.confidence}%` }}
                              />
                            </div>
                            <span className="text-xs text-slate-400">{example.confidence}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <button className="flex-1 py-3 bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-500 hover:to-cyan-600 rounded-xl font-semibold transition-all shadow-lg hover:shadow-cyan-500/50">
                    Continue Learning
                  </button>
                  <button className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-xl font-semibold transition-all">
                    Ask AI Mentor
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'validation' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold mb-2">Skill Validation</h2>
                  <p className="text-slate-400">Hands-on assessments and code challenges</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-emerald-900/40 to-emerald-700/40 rounded-xl p-5 border border-emerald-500/30">
                    <div className="text-sm text-emerald-300 mb-1">Tasks Completed</div>
                    <div className="text-3xl font-bold text-emerald-400">
                      {validationData.tasksCompleted}/{validationData.tasksTotal}
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-cyan-900/40 to-cyan-700/40 rounded-xl p-5 border border-cyan-500/30">
                    <div className="text-sm text-cyan-300 mb-1">Accuracy Rate</div>
                    <div className="text-3xl font-bold text-cyan-400">{validationData.accuracy}%</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-900/40 to-purple-700/40 rounded-xl p-5 border border-purple-500/30">
                    <div className="text-sm text-purple-300 mb-1">Proficiency</div>
                    <div className="text-3xl font-bold text-purple-400">Intermediate</div>
                  </div>
                </div>

                {/* Recent Tests */}
                <div>
                  <h3 className="font-semibold mb-4 text-lg">Recent Assessments</h3>
                  <div className="space-y-3">
                    {validationData.recentTests.map((test, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-900/50 rounded-xl p-4 border border-slate-700 hover:border-cyan-500/50 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg ${
                              test.status === 'passed'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : 'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {test.score}
                            </div>
                            <div>
                              <div className="font-semibold">{test.name}</div>
                              <div className="text-sm text-slate-400">{test.module}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs px-3 py-1 rounded-full ${
                              test.status === 'passed'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : 'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {test.status === 'passed' ? 'Passed' : 'Needs Review'}
                            </span>
                            <CheckCircle className={`w-6 h-6 ${
                              test.status === 'passed' ? 'text-emerald-400' : 'text-yellow-400'
                            }`} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Next Challenge */}
                <div className="bg-gradient-to-br from-purple-900/40 to-cyan-900/40 rounded-xl p-5 border border-purple-500/30">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-400" />
                    Next Challenge Available
                  </h3>
                  <div className="mb-4">
                    <div className="font-semibold text-lg mb-2">Docker Compose Configuration</div>
                    <p className="text-sm text-slate-300">
                      Set up multi-container application with database, cache, and API services
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mb-4">
                    <span>⏱️ 30 mins</span>
                    <span>•</span>
                    <span>💪 Intermediate</span>
                    <span>•</span>
                    <span>⭐ 20 points</span>
                  </div>
                  <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 rounded-xl font-semibold transition-all shadow-lg">
                    Start Challenge
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'adaptation' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold mb-2">Adaptive Learning Path</h2>
                  <p className="text-slate-400">AI-powered personalization for your learning journey</p>
                </div>

                {/* Learning Profile */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-cyan-900/40 to-cyan-700/40 rounded-xl p-5 border border-cyan-500/30">
                    <div className="text-sm text-cyan-300 mb-2">Learning Velocity</div>
                    <div className="text-2xl font-bold text-cyan-400 mb-3">{adaptationMetrics.learningVelocity}</div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs text-slate-300">30% faster than average</span>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-900/40 to-purple-700/40 rounded-xl p-5 border border-purple-500/30">
                    <div className="text-sm text-purple-300 mb-2">Learning Style</div>
                    <div className="text-xl font-bold text-purple-400 mb-3">{adaptationMetrics.preferredStyle}</div>
                    <div className="flex items-center gap-2">
                      <Brain className="w-4 h-4 text-purple-400" />
                      <span className="text-xs text-slate-300">Content optimized</span>
                    </div>
                  </div>
                </div>

                {/* Struggling Areas */}
                <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-700">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-yellow-400" />
                    Focus Areas Identified
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {adaptationMetrics.strugglingAreas.map((area, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-2 bg-yellow-500/20 text-yellow-300 rounded-lg text-sm border border-yellow-500/30"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                {/* AI Recommendations */}
                <div>
                  <h3 className="font-semibold mb-4 text-lg flex items-center gap-2">
                    <Zap className="w-5 h-5 text-cyan-400" />
                    Personalized Recommendations
                  </h3>
                  <div className="space-y-3">
                    {adaptationMetrics.recommendations.map((rec, idx) => (
                      <div
                        key={idx}
                        className="bg-gradient-to-r from-slate-900/50 to-cyan-900/20 rounded-xl p-4 border border-slate-700 hover:border-cyan-500/50 transition-all flex items-start gap-3 cursor-pointer group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/30 transition-all">
                          <span className="text-cyan-400 font-bold">{idx + 1}</span>
                        </div>
                        <p className="text-sm text-slate-300 pt-1">{rec}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Suggestion Box */}
                <div className="bg-gradient-to-br from-purple-900/40 to-cyan-900/40 rounded-xl p-5 border border-purple-500/30">
                  <div className="flex items-start gap-3 mb-4">
                    <Brain className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-2 text-purple-300">AI Path Suggestion</h3>
                      <p className="text-sm text-slate-300">{adaptationMetrics.nextSuggestion}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 rounded-xl font-semibold transition-all shadow-lg">
                      Optimize My Path
                    </button>
                    <button className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-xl font-semibold transition-all">
                      Continue As Is
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardAIDemo;