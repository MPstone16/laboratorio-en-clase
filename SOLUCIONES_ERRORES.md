# Soluciones a los errores

## 1. Conexión a PostgreSQL desde DBeaver

PostgreSQL escucha en el puerto `5432` dentro de Docker. El puerto `5435` se publica en el equipo anfitrión para que DBeaver pueda conectarse. Por eso, los servicios dentro de Docker deben usar el puerto `5432`, no `5435`.

La configuración relevante en `docker-compose.yaml` debe quedar así:

```yaml
services:
  pg-primary:
    ports:
      - "5435:5432"

  pg-replica:
    # La réplica consulta al servicio principal por el puerto interno.
    # Usar pg-primary:5432 en pg_isready y pg_basebackup.

  backend:
    environment:
      DATABASE_URL: postgres://app:secret@pg-primary:5432/mydb
```

Después de guardar los cambios, recrea los servicios:

```powershell
docker compose up -d
```

En DBeaver, configura la conexión a la base principal:

| Campo | Valor |
|---|---|
| Host | `localhost` |
| Puerto | `5435` |
| Base de datos | `mydb` |
| Usuario | `app` |
| Contraseña | `secret` |

El puerto que se usa desde DBeaver es `5435`; el puerto `5432` es para las conexiones entre contenedores.

## 2. Error de canal de mensajes asíncronos del navegador

El mensaje `A listener indicated an asynchronous response by returning true, but the message channel closed before a response was received` suele originarse en una extensión del navegador y no necesariamente en la aplicación o en PostgreSQL.

1. Abre la página en una ventana de incógnito con las extensiones desactivadas.
2. Si el error desaparece, desactiva o actualiza las extensiones una por una para identificar cuál lo causa.
3. Si continúa sin extensiones y una función de la página falla, revisa los errores relacionados en la consola y en la pestaña **Network** de las herramientas de desarrollador.
4. Si el código de la aplicación usa `chrome.runtime.onMessage` o `browser.runtime.onMessage`, comprueba que cada ruta asíncrona envíe una respuesta y que `return true` solo se use cuando la respuesta realmente se enviará de forma asíncrona.
