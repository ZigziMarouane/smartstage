import {
  Body, Controller, Delete, Get, Param,NotFoundException,
  ParseIntPipe, Patch, Post,
} from '@nestjs/common';
import { StageService } from './stage.service';
@Controller('stages')
export class StageController {
    constructor(private readonly stageService: StageService) {}
    @Get()
    async findAll() {
        return this.stageService.findAll();
    }
    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        const stage = await this.stageService.findOne(id);
        if (!stage) {
            throw new NotFoundException(`L'offre ${id} n'existe pas`);
        }
        return stage;
    }
    @Get('ville/:ville')
    async parVille(@Param('ville') ville: string) {
        const stages = await this.stageService.parVille(ville);
        if (stages.length === 0) {
            throw new NotFoundException(`Aucune offre trouvée pour la ville ${ville}`);
        }
        return stages;
    }
    @Post()
    async addStage(@Body() stageData: any) {
        return this.stageService.addStage(stageData);
    }
    @Patch(':id')
    async updateStage(@Param('id', ParseIntPipe) id: number, @Body() stageData: any) {
        return this.stageService.updateStage(id, stageData);
    }
    @Delete(':id')
    async deleteStage(@Param('id', ParseIntPipe) id: number) {
        return this.stageService.deleteStage(id);
    }

}
