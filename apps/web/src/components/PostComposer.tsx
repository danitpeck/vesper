import { FormEvent, useState } from 'react';
import { PostMode } from '../types';

interface PostComposerProps {
  onSubmit: (input: { mode: PostMode; body: string }) => Promise<void>;
}

const MODES: Array<{ label: string; value: PostMode }> = [
  { label: 'Speak', value: 'ic_dialogue' },
  { label: 'Narrate', value: 'ic_narration' },
  { label: 'OOC', value: 'ooc' },
];

export function PostComposer({ onSubmit }: PostComposerProps) {
  const [mode, setMode] = useState<PostMode>('ic_dialogue');
  const [body, setBody] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    try {
      setError(null);
      setIsSubmitting(true);
      await onSubmit({ mode, body });
      setBody('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create post');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="card composer" onSubmit={handleSubmit}>
      <div className="mode-toggle" role="group" aria-label="Post mode">
        {MODES.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setMode(item.value)}
            className={mode === item.value ? 'active' : ''}
            aria-pressed={mode === item.value}
            aria-label={item.label}
          >
            {item.label}
          </button>
        ))}
      </div>

      <textarea
        value={body}
        onChange={(event) => setBody(event.target.value)}
        rows={4}
        placeholder="Write your post..."
        required
      />

      {error && <p className="error">{error}</p>}

      <button className="btn" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Posting...' : 'Post'}
      </button>
    </form>
  );
}
