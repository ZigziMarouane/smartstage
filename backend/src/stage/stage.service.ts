import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StageService {
    constructor(private readonly prisma: PrismaService) {}
    async findAll() {
        return this.prisma.findAll();
    }
    async findOne(id: number) {
        return this.prisma.findOne(id);
    }
    async parVille(ville: string) {
        return this.prisma.parVille(ville);
    }
    async addStage(stageData: any) {
        return this.prisma.addStage(stageData);
    }
    async updateStage(id: number, stageData: any) {
        return this.prisma.updateStage(id, stageData);
    }
    async deleteStage(id: number) {
        return this.prisma.deleteStage(id);
    }
}
