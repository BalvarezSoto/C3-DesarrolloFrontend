import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AtencionExternalDto } from './dto/atencion-external.dto.js';

@Injectable()
export class AtencionesService {
  private readonly apiUrl = 'http://localhost:3001/api/atenciones';

  constructor(private readonly httpService: HttpService) {}

  async obtenerTodas(): Promise<AtencionExternalDto[]> {
    try {
      const respuesta = await firstValueFrom(
        this.httpService.get<AtencionExternalDto[]>(this.apiUrl),
      );
      return respuesta.data;
    } catch (error) {
      throw new InternalServerErrorException(
        'Error al obtener las atenciones desde el servidor central',
      );
    }
  }

  async obtenerPorId(id: string): Promise<AtencionExternalDto> {
    try {
      const respuesta = await firstValueFrom(
        this.httpService.get<AtencionExternalDto>(`${this.apiUrl}/${id}`),
      );
      return respuesta.data;
    } catch (error: any) {
      if (error.response && error.response.status === 404) {
        throw new NotFoundException(`Atención con ID ${id} no encontrada`);
      }
      throw new InternalServerErrorException(
        'Error al consultar la atención en el servidor central',
      );
    }
  }
}
