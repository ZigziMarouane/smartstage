import { Module } from '@nestjs/common';
import { StageController } from './stage.controller';
import { StageService } from './stage.service';
import { PrismaModule } from '../prisma/prisma.module';
@Module({
  controllers: [StageController],
  imports: [PrismaModule],
  providers: [StageService]
})
export class StageModule {}
