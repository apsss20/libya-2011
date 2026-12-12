import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import PrerequisitesPage from './pages/PrerequisitesPage';
import CivilWarPage from './pages/CivilWarPage';
import InterventionPage from './pages/InterventionPage';
import OperationPage from './pages/OperationPage';
import ConsequencesPage from './pages/ConsequencesPage';
import AssessmentPage from './pages/AssessmentPage';
import SourcesPage from './pages/SourcesPage';

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(search);
    if (!params.get('doc')) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="prerequisites" element={<PrerequisitesPage />} />
          <Route path="civil-war" element={<CivilWarPage />} />
          <Route path="intervention" element={<InterventionPage />} />
          <Route path="operation" element={<OperationPage />} />
          <Route path="consequences" element={<ConsequencesPage />} />
          <Route path="assessment" element={<AssessmentPage />} />
          <Route path="sources" element={<SourcesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}