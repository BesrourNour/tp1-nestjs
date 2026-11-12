import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { CvService } from './cv.service';
import { CreateCvDto } from './dto/create-cv.dto';
import { UpdateCvDto } from './dto/update-cv.dto';
import { AuthGuard } from '@nestjs/passport';
import { AdminGuard } from '../auth/guards/admin/admin.guard';

@UseGuards(AuthGuard('jwt')) // applique le guard d'authentification à toutes les routes du contrôleur
@Controller('cv')
export class CvController {
  constructor(private readonly cvService: CvService) {}

  @Post()
  create(@Body() createCvDto: CreateCvDto, @Request() req: any) {
    return this.cvService.create(createCvDto, req.user.id);
  }

  @Get()
  findAll(@Request() req: any) {
    return this.cvService.findAll(req.user.id,req.user.role,);
  }

  @UseGuards(AdminGuard)
  @Get('all')
  findAllAdmin(@Request() req: any) {
  return this.cvService.findAll(req.user.id, req.user.role);
}

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req: any) {
    return this.cvService.findOne(+id, req.user.id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCvDto: UpdateCvDto, @Request() req: any) {
    return this.cvService.update(+id, updateCvDto, req.user.id);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Request() req: any) {
    return this.cvService.remove(+id, req.user.id);
  }
}
