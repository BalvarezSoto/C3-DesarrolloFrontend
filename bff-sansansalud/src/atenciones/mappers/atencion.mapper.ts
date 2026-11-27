import { Injectable } from '@nestjs/common';
import { AtencionExternalDto } from '../dto/atencion-external.dto.js';
import { AtencionFrontendDto } from '../dto/atencion-frontend.dto.js';

@Injectable()
export class AtencionMapper {
  formatearNombre(nombre: string, apellido: string): string {
    const inicial = nombre.charAt(0).toUpperCase();
    return `${inicial}. ${apellido}`;
  }

  calcularCopago(valorConsulta: number, prevision: string): number {
    if (prevision === 'FONASA') {
      return valorConsulta * 0.2;
    }
    if (prevision === 'ISAPRE') {
      return valorConsulta * 0.3;
    }
    return valorConsulta;
  }

  toFrontend(atencion: AtencionExternalDto): AtencionFrontendDto {
    return {
      id: atencion.id,
      paciente: this.formatearNombre(
        atencion.pacienteNombre,
        atencion.pacienteApellido,
      ),
      medico: this.formatearNombre(
        atencion.medicoNombre,
        atencion.medicoApellido,
      ),
      especialidad: atencion.especialidad.toLowerCase(),
      fechaHora: atencion.fechaHora,
      prevision: atencion.prevision,
      copago: this.calcularCopago(atencion.valorConsulta, atencion.prevision),
      estado: atencion.estado,
    };
  }

  toFrontendList(atenciones: AtencionExternalDto[]): AtencionFrontendDto[] {
    return atenciones.map((atencion) => this.toFrontend(atencion));
  }
}
