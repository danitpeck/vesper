import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { CreateSceneDto } from './dto/create-scene.dto';
import { Character } from './entities/character.entity';
import { Post, PostMode } from './entities/post.entity';
import { Scene } from './entities/scene.entity';

const POST_MODES: PostMode[] = ['ic_dialogue', 'ic_narration', 'ooc'];

@Injectable()
export class ScenesService {
  private nextSceneId = 1;
  private nextPostId = 1;

  private readonly scenes: Scene[] = [];
  private readonly posts: Post[] = [];

  // Minimal character store for referential checks while keeping API scope small.
  private readonly characters: Character[] = [
    { id: 1, name: 'Narrator' },
  ];

  getScenes(): Scene[] {
    return [...this.scenes];
  }

  createScene(input: CreateSceneDto): Scene {
    if (!input || typeof input !== 'object') {
      throw new BadRequestException('invalid payload');
    }

    const title = input.title?.trim();
    if (!title) {
      throw new BadRequestException('title is required');
    }

    const scene: Scene = {
      id: this.nextSceneId++,
      title,
      createdAt: new Date().toISOString(),
    };

    this.scenes.push(scene);
    return scene;
  }

  getScene(sceneId: number): Scene {
    const scene = this.scenes.find((item) => item.id === sceneId);
    if (!scene) {
      throw new NotFoundException('scene not found');
    }

    return scene;
  }

  getScenePosts(sceneId: number): Post[] {
    this.getScene(sceneId);
    return this.posts.filter((item) => item.sceneId === sceneId);
  }

  createScenePost(sceneId: number, input: CreatePostDto): Post {
    this.getScene(sceneId);

    if (!input || typeof input !== 'object') {
      throw new BadRequestException('invalid payload');
    }

    const body = input.body?.trim();
    if (!body) {
      throw new BadRequestException('body is required');
    }

    if (!POST_MODES.includes(input.mode)) {
      throw new BadRequestException('mode must be ic_dialogue, ic_narration, or ooc');
    }

    if (input.characterId !== undefined && !this.hasCharacter(input.characterId)) {
      throw new BadRequestException('characterId not found');
    }

    const post: Post = {
      id: this.nextPostId++,
      sceneId,
      characterId: input.characterId,
      mode: input.mode,
      body,
      createdAt: new Date().toISOString(),
    };

    this.posts.push(post);
    return post;
  }

  private hasCharacter(characterId: number): boolean {
    return this.characters.some((item) => item.id === characterId);
  }
}
