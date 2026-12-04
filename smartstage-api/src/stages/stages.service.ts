import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
@Injectable()
export class StagesService implements OnModuleDestroy {
  private prisma = new PrismaClient();
  findAll() {
    return this.prisma.stages.findMany();
  }
  findOne(id: number) {
    return this.prisma.stages.findUnique({ where: { id } });
  }
  async onModuleDestroy() {
    await this.prisma.$disconnect();
  }
  parRabat(){
    return this.prisma.stages.findMany(({where: { ville: "Rabat"}}))
}
}