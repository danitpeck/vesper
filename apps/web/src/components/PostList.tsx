import { Post } from '../types';

interface PostListProps {
  posts: Post[];
}

const OOC_USER_NAME = 'You';

function characterName(post: Post): string {
  if (post.mode === 'ooc') {
    return `${OOC_USER_NAME} (OOC)`;
  }

  if (post.characterId === 1) {
    return 'Narrator';
  }

  if (post.characterId) {
    return `Character ${post.characterId}`;
  }

  return 'Narrator';
}

function avatarInitial(name: string): string {
  return name.charAt(0).toUpperCase();
}

export function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return <p className="muted">No posts yet.</p>;
  }

  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.id} className={`post post-${post.mode}`}>
          <div className="post-row">
            <div className="post-avatar" aria-hidden="true">
              {avatarInitial(characterName(post))}
            </div>

            <div className="post-content">
              <div className="post-byline">
                <span className="post-character">{characterName(post)}</span>
                <time className="post-time" dateTime={post.createdAt}>
                  {new Date(post.createdAt).toLocaleTimeString()}
                </time>
              </div>

              <p className="post-body">{post.body}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
