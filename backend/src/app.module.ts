import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { StageService } from './stage/stage.service';
import { StageModule } from './stage/stage.module';

@Module({
  imports: [PrismaModule, StageModule],
  controllers: [AppController],
  providers: [AppService, StageService],
})
export class AppModule {}
