export type PostMode = 'ic_dialogue' | 'ic_narration' | 'ooc';

export interface Scene {
  id: number;
  title: string;
  createdAt: string;
}

export interface Post {
  id: number;
  sceneId: number;
  characterId?: number;
  mode: PostMode;
  body: string;
  createdAt: string;
}
