import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { CreateSceneDto } from './dto/create-scene.dto';
import { ScenesService } from './scenes.service';

@Controller('scenes')
export class ScenesController {
  constructor(private readonly scenesService: ScenesService) {}

  @Get()
  getScenes() {
    return this.scenesService.getScenes();
  }

  @Post()
  createScene(@Body() createSceneDto: CreateSceneDto) {
    return this.scenesService.createScene(createSceneDto);
  }

  @Get(':id')
  getScene(@Param('id', ParseIntPipe) id: number) {
    return this.scenesService.getScene(id);
  }

  @Get(':id/posts')
  getScenePosts(@Param('id', ParseIntPipe) id: number) {
    return this.scenesService.getScenePosts(id);
  }

  @Post(':id/posts')
  createScenePost(
    @Param('id', ParseIntPipe) id: number,
    @Body() createPostDto: CreatePostDto,
  ) {
    return this.scenesService.createScenePost(id, createPostDto);
  }
}
