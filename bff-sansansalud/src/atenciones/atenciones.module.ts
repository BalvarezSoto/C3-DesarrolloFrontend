import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { AtencionesController } from './atenciones.controller.js';
import { AtencionesService } from './atenciones.service.js';
import { AtencionMapper } from './mappers/atencion.mapper.js';

@Module({
  imports: [HttpModule],
  controllers: [AtencionesController],
  providers: [AtencionesService, AtencionMapper],
})
export class AtencionesModule {}
