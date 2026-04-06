import { Type } from 'class-transformer';
import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { PostMode } from '../entities/post.entity';

const POST_MODE_VALUES: PostMode[] = ['ic_dialogue', 'ic_narration', 'ooc'];

export class CreatePostDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  characterId?: number;

  @IsIn(POST_MODE_VALUES)
  mode!: PostMode;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  body!: string;
}
