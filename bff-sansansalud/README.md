# BFF SansanSalud

Servicio Backend for Frontend (BFF) desarrollado en NestJS para el Certamen 3. Consume una API simulada en Mockoon (puerto 3001) y expone los datos transformados en el puerto 3000.

## Instalación

```bash
npm install
```

## Ejecución

```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run start:prod
```

## Endpoints

- `GET /atenciones`: Retorna la lista de atenciones médicas.
- `GET /atenciones/:id`: Retorna el detalle de una atención por ID (ej. `AT-101`).
