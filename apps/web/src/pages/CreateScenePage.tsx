import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createScene } from '../api';

export function CreateScenePage() {
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();

    try {
      setError(null);
      setIsSubmitting(true);
      const scene = await createScene({ title });
      navigate(`/scenes/${scene.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create scene');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section>
      <div className="page-header">
        <h2>Create Scene</h2>
        <Link to="/scenes" className="btn btn-secondary">
          Back
        </Link>
      </div>

      <form className="card form" onSubmit={onSubmit}>
        <label htmlFor="scene-title">Title</label>
        <input
          id="scene-title"
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter scene title"
          required
        />

        {error && <p className="error">{error}</p>}

        <button className="btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create Scene'}
        </button>
      </form>
    </section>
  );
}
