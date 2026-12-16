import { Injectable,OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService implements OnModuleDestroy {
    private prisma = new PrismaClient();
  findAll() {
    return this.prisma.stages.findMany();
  }
  findOne(id: number) {
    return this.prisma.stages.findUnique({ where: { id } });
  }
  parVille(ville: string) {
    return this.prisma.stages.findMany({ where: { ville } });
  }
  addStage(stageData: any) {
    return this.prisma.stages.create({ data: stageData });
  }
  updateStage(id: number, stageData: any) {
    return this.prisma.stages.update({ where: { id }, data: stageData });
  }
  deleteStage(id: number) {
    return this.prisma.stages.delete({ where: { id } });
  }
  async onModuleDestroy() {
    await this.prisma.$disconnect();
  }
  parRabat(){
    return this.prisma.stages.findMany(({where: { ville: "Rabat"}}))
  }
  }
