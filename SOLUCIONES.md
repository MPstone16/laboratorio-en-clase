# Soluciones del proyecto

## Abrir el frontend desde el navegador

El backend publica `localhost:8080` y responde `Hello World!` en `/`. El frontend también escucha en el puerto `8080` dentro de su contenedor, pero `EXPOSE 8080` no publica ese puerto en el host.

En `docker-compose.yaml`, el frontend está publicado como `3000:8080`:

- `3000` es el puerto del host.
- `8080` es el puerto dentro del contenedor.

Abre el frontend en <http://localhost:3000>. El backend conserva `localhost:8080`, que es donde el JavaScript del frontend envía las solicitudes.

## El formulario hace una navegación normal y no envía los datos

El HTML carga `assets/js/main.js`. El registro de Docker mostró un `404` para esa ruta, así que el manejador JavaScript del formulario no se cargaba y el navegador enviaba el formulario como una solicitud normal.

En `frontend/Dockerfile`, copia la carpeta `assets` conservando su nombre:

```dockerfile
COPY ./frontend/assets ./assets
```

Después reconstruye y recrea el frontend:

```powershell
docker compose up -d --build --force-recreate frontend
```

Se comprobó que `http://localhost:3000/assets/js/main.js` responde con HTTP 200 después de reconstruirlo.

## El backend falla al instalar dependencias durante el build

El `package.json` del backend está dentro de `backend/`, pero el contexto de build original era la raíz del proyecto. En `docker-compose.yaml`, configura el servicio `backend` así:

```yaml
backend:
  build:
    context: ./backend
    dockerfile: Dockerfile
```

Con ese contexto, `bun install` encuentra el `backend/package.json`.

## El envío del formulario recibe un error 500

El backend consulta la tabla `contact_requests`, pero PostgreSQL no la tenía creada. El esquema está definido en `db/contact_requests.sql`, pero Compose no lo ejecuta automáticamente.

Desde PowerShell, en la raíz del proyecto, puedes crear la tabla en la base de datos actual con:

```powershell
Get-Content .\db\contact_requests.sql -Raw | docker compose exec -T pg-primary psql -U app -d mydb
```

El backend debería entonces poder completar sus consultas a `contact_requests`.
