import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
  Link,
} from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';
import DashboardLayout from './dashboard/DashboardLayout';
import Dashboard from './dashboard/pages/Dashboard';
import ManagerReport from './dashboard/pages/ManagerReport';
import BrillianceReport from './dashboard/pages/BrillianceReport';
import ModuleCatalog from './dashboard/pages/ModuleCatalog';
import ModuleLibrary from './dashboard/pages/ModuleLibrary';
import ModuleLessons from './dashboard/pages/ModuleLessons';
import LessonView from './dashboard/pages/LessonView';
import ProgrammePage from './dashboard/pages/ProgrammePage';
import InsightModuleView from './dashboard/pages/InsightModuleView';
import MyLearningLanding from './dashboard/pages/MyLearningLanding';
import MindSyncProgrammePage from './dashboard/pages/MindSyncProgrammePage';
import MindSyncModulePage from './dashboard/pages/MindSyncModulePage';
import RevealHiddenBrillianceSurvey from './pages/RevealHiddenBrillianceSurvey';
import MindSync from './pages/MindSync';
import MindSyncSurvey from './pages/MindSyncSurvey';
import MindSyncModuleResults from './pages/MindSyncModuleResults';
import Login from './components/Login';
import Signup from './components/Signup';
import ElaraLayout from './elara/ElaraLayout';
import HomePage from './elara/pages/HomePage';
import MindSyncPage from './elara/pages/MindSyncPage';
import TheOtherSidePage from './elara/pages/TheOtherSidePage';
import InclusionPage from './elara/pages/InclusionPage';
import WhyPage from './elara/pages/WhyPage';
import ContactPage from './elara/pages/ContactPage';
import { VideoProvider } from './contexts/VideoContext';

function DashboardComingSoon({ title }: { title: string }) {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">{title}</h1>
          <p className="text-white/80 text-lg md:text-xl leading-relaxed">
            Coming Soon
          </p>

          <div className="mt-10">
            <Link
              to="/dashboard/my-learning/mind-sync"
              className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-semibold text-white shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, #60A5FA, #9333EA)',
                boxShadow: '0 8px 32px rgba(96, 165, 250, 0.35)',
              }}
            >
              Back to Mind Sync
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

function AppContent() {
  const location = useLocation();
  const isDashboard =
    location.pathname.startsWith('/dashboard') ||
    location.pathname.startsWith('/survey') ||
    location.pathname === '/login' ||
    location.pathname === '/signup';

  return (
    <div className="min-h-screen">
      {isDashboard ? (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="my-learning" element={<MyLearningLanding />} />
            <Route
              path="my-learning/future-sync"
              element={<ModuleCatalog />}
            />
            <Route
              path="my-learning/mind-sync"
              element={<MindSyncProgrammePage />}
            />
            <Route
              path="my-learning/mind-sync/modules/:moduleId"
              element={<MindSyncModulePage />}
            />
            <Route
              path="my-learning/mind-sync/module-2"
              element={<DashboardComingSoon title="Mind Sync Module 2" />}
            />
            <Route
              path="my-learning/programme/:programmeId"
              element={<ProgrammePage />}
            />
            <Route
              path="my-learning/programme/:programmeId/insights/:insightSlug"
              element={<InsightModuleView />}
            />
            <Route
              path="my-learning/modules/:moduleId/lessons/:lessonId"
              element={<LessonView />}
            />
            <Route
              path="my-learning/modules/:moduleId"
              element={<ModuleLessons />}
            />
            <Route
              path="my-learning/modules"
              element={<ModuleLibrary />}
            />
            <Route path="manager-report" element={<ManagerReport />} />
            <Route path="brilliance-report" element={<BrillianceReport />} />
          </Route>
          <Route
            path="/survey/reveal-hidden-brilliance"
            element={<RevealHiddenBrillianceSurvey />}
          />
          <Route path="/survey/mind-sync" element={<MindSync />} />
          <Route path="/survey/mind-sync/start" element={<MindSyncSurvey />} />
          <Route
            path="/survey/mind-sync/module/:moduleNumber"
            element={<MindSyncModuleResults />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      ) : (
        <Routes>
          <Route element={<ElaraLayout />}>
            <Route index element={<HomePage />} />
            <Route path="mind-sync" element={<MindSyncPage />} />
            <Route path="the-other-side" element={<TheOtherSidePage />} />
            <Route path="inclusion" element={<InclusionPage />} />
            <Route path="why" element={<WhyPage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      )}
    </div>
  );
}

function App() {
  return (
    <VideoProvider>
      <Router>
        <ScrollToTop />
        <AppContent />
      </Router>
    </VideoProvider>
  );
}

export default App;
