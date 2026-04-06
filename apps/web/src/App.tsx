import { Navigate, Route, Routes } from 'react-router-dom';
import { CreateScenePage } from './pages/CreateScenePage';
import { SceneDetailPage } from './pages/SceneDetailPage';
import { SceneListPage } from './pages/SceneListPage';

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <h1>Vesper</h1>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/scenes" replace />} />
          <Route path="/scenes" element={<SceneListPage />} />
          <Route path="/scenes/new" element={<CreateScenePage />} />
          <Route path="/scenes/:id" element={<SceneDetailPage />} />
          <Route path="*" element={<Navigate to="/scenes" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
