import { Controller, Get, Param } from '@nestjs/common';
import { AtencionesService } from './atenciones.service.js';
import { AtencionMapper } from './mappers/atencion.mapper.js';
import { AtencionFrontendDto } from './dto/atencion-frontend.dto.js';

@Controller('atenciones')
export class AtencionesController {
  constructor(
    private readonly atencionesService: AtencionesService,
    private readonly atencionMapper: AtencionMapper,
  ) {}

  @Get()
  async obtenerAtenciones(): Promise<AtencionFrontendDto[]> {
    const atenciones = await this.atencionesService.obtenerTodas();
    return this.atencionMapper.toFrontendList(atenciones);
  }

  @Get(':id')
  async obtenerAtencionPorId(
    @Param('id') id: string,
  ): Promise<AtencionFrontendDto> {
    const atencion = await this.atencionesService.obtenerPorId(id);
    return this.atencionMapper.toFrontend(atencion);
  }
}
