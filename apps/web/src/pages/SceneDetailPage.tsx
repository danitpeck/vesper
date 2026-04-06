import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { createScenePost, getScene, getScenePosts } from '../api';
import { PostComposer } from '../components/PostComposer';
import { PostList } from '../components/PostList';
import { Post, PostMode, Scene } from '../types';

export function SceneDetailPage() {
  const params = useParams();
  const sceneId = Number(params.id);

  const [scene, setScene] = useState<Scene | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!Number.isFinite(sceneId)) {
      setError('Invalid scene id');
      setScene(null);
      setPosts([]);
      setIsLoading(false);
      return;
    }

    let isActive = true;

    const load = async () => {
      try {
        setError(null);
        setIsLoading(true);

        const [sceneData, postData] = await Promise.all([
          getScene(sceneId),
          getScenePosts(sceneId),
        ]);

        if (!isActive) {
          return;
        }

        setScene(sceneData);
        setPosts(postData);
      } catch (err) {
        if (!isActive) {
          return;
        }

        setError(err instanceof Error ? err.message : 'Failed to load scene');
        setScene(null);
        setPosts([]);
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    load();

    return () => {
      isActive = false;
    };
  }, [sceneId]);

  const onCreatePost = async (input: { mode: PostMode; body: string }) => {
    const post = await createScenePost(sceneId, input);
    setPosts((prev) => [...prev, post]);
  };

  if (isLoading) {
    return <p className="muted">Loading scene...</p>;
  }

  if (error || !scene) {
    return (
      <section>
        <p className="error">{error ?? 'Scene not found'}</p>
        <Link className="btn btn-secondary" to="/scenes">
          Back to scenes
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className="page-header">
        <h2>{scene.title}</h2>
        <Link className="btn btn-secondary" to="/scenes">
          Back
        </Link>
      </div>

      <PostList posts={posts} />
      <PostComposer onSubmit={onCreatePost} />
    </section>
  );
}
