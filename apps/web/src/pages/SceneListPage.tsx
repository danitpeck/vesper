import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getScenes } from '../api';
import { Scene } from '../types';

export function SceneListPage() {
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setError(null);
        setIsLoading(true);
        const data = await getScenes();
        setScenes(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load scenes');
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, []);

  return (
    <section>
      <div className="page-header">
        <h2>Scenes</h2>
        <Link className="btn" to="/scenes/new">
          New Scene
        </Link>
      </div>

      {isLoading && <p className="muted">Loading scenes...</p>}
      {error && <p className="error">{error}</p>}

      {!isLoading && !error && scenes.length === 0 && (
        <p className="muted">No scenes yet. Create your first one.</p>
      )}

      {scenes.length > 0 && (
        <ul className="scene-list">
          {scenes.map((scene) => (
            <li key={scene.id}>
              <Link to={`/scenes/${scene.id}`}>
                <strong>{scene.title}</strong>
                <span>{new Date(scene.createdAt).toLocaleString()}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
