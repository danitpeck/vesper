import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateSceneDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title!: string;
}
