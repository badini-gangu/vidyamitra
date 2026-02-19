
import React, { useState } from 'react';
import Layout from './components/Layout';
import AuthPage from './pages/Auth';
import Dashboard from './pages/Dashboard';
import ResumeAnalysisPage from './pages/ResumeAnalysis';
import LearningPlanPage from './pages/LearningPlan';
import QuizPage from './pages/Quiz';
import JobSearchPage from './pages/JobSearch';
import InterviewPage from './pages/Interview';
import { AppView, UserProfile } from './types';
import { MessageCircle, Code, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);

  const handleLogin = (userData: { name: string; email: string; role: string }) => {
    const profile: UserProfile = {
      name: userData.name,
      email: userData.email,
      role: userData.role,
      skills: ['React', 'TypeScript', 'JavaScript'],
      resumeScore: 78,
      skillScore: 62
    };
    setUser(profile);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCurrentView(AppView.DASHBOARD);
  };

  if (!isAuthenticated) {
    return <AuthPage onLoginSuccess={handleLogin} />;
  }

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.RESUME_ANALYZE:
        return <ResumeAnalysisPage />;
      case AppView.LEARNING_PLAN:
        return <LearningPlanPage />;
      case AppView.QUIZ:
        return <QuizPage />;
      case AppView.JOB_SEARCH:
        return <JobSearchPage />;
      case AppView.INTERVIEW:
        return <InterviewPage />;
      case AppView.PROGRESS:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-8 rounded-3xl shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-slate-800">Learning Milestone</h3>
              <div className="space-y-6">
                {[
                  { label: 'React Native Expert', progress: 85, className: 'indigo' },
                  { label: 'System Design Patterns', progress: 40, className: 'blue' },
                  { label: 'Python for Data Science', progress: 65, className: 'orange' },
                ].map((item, i) => {
                  const colorMap: Record<string, string> = {
                    indigo: 'indigo-600',
                    blue: 'blue-600',
                    orange: 'orange-600'
                  };
                  const progressColor = colorMap[item.className];
                  return (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-sm font-bold">
                        <span className="text-slate-700">{item.label}</span>
                        <span className={`text-${item.className}-600`}>{item.progress}%</span>
                      </div>
                      <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-${item.className}-600 transition-all duration-1000 progress-bar`}
                          style={{ width: `${item.progress}%` } as React.CSSProperties}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="glass-card p-8 rounded-3xl shadow-sm text-center flex flex-col items-center justify-center">
               <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <ShieldCheck size={32} />
               </div>
               <h3 className="text-xl font-bold text-slate-800 mb-2">Job Ready Status</h3>
               <p className="text-slate-500 mb-6">You are in the top 15% of candidates for Full-stack roles.</p>
               <div className="px-6 py-2 bg-green-600 text-white rounded-full font-bold text-sm shadow-md">
                 92% Eligibility
               </div>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout 
      currentView={currentView} 
      setView={setCurrentView}
      user={user}
      onLogout={handleLogout}
    >
      {renderView()}
    </Layout>
  );
};

export default App;
