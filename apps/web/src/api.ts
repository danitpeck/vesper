import { Post, PostMode, Scene } from './types';

const API_BASE = '/api';

function extractErrorMessage(data: unknown): string {
  if (!data || typeof data !== 'object') {
    return 'Request failed';
  }

  const maybeMessage = (data as { message?: unknown }).message;
  if (typeof maybeMessage === 'string' && maybeMessage.trim()) {
    return maybeMessage;
  }

  if (Array.isArray(maybeMessage)) {
    const text = maybeMessage.filter((item): item is string => typeof item === 'string').join(', ');
    if (text) {
      return text;
    }
  }

  const maybeError = (data as { error?: unknown }).error;
  if (typeof maybeError === 'string' && maybeError.trim()) {
    return maybeError;
  }

  return 'Request failed';
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    let message = 'Request failed';
    try {
      const data = await response.json();
      message = extractErrorMessage(data);
    } catch {
      // Ignore parse failures and return generic message.
    }
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export function getScenes() {
  return request<Scene[]>('/scenes');
}

export function createScene(payload: { title: string }) {
  return request<Scene>('/scenes', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getScene(sceneId: number) {
  return request<Scene>(`/scenes/${sceneId}`);
}

export function getScenePosts(sceneId: number) {
  return request<Post[]>(`/scenes/${sceneId}/posts`);
}

export function createScenePost(
  sceneId: number,
  payload: { mode: PostMode; body: string; characterId?: number },
) {
  return request<Post>(`/scenes/${sceneId}/posts`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
