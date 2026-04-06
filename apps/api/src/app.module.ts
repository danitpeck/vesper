import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ScenesModule } from './scenes/scenes.module';

@Module({
  imports: [ScenesModule],
  controllers: [AppController],
})
export class AppModule {}
