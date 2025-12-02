# Panadería App - Deployment

Este proyecto incluye Docker y Docker Compose para un despliegue fácil.

## 🚀 Despliegue con Docker

### Prerrequisitos
- Docker
- Docker Compose

### Configuración

1. **Configurar variables de entorno:**
   ```bash
   cd server
   cp .env.example .env
   # Edita .env con tu URL de Neon.tech
   ```

2. **Construir y ejecutar:**
   ```bash
   # Desde la carpeta raíz del proyecto
   docker-compose up --build
   ```

3. **Acceder a la aplicación:**
   - Frontend: http://localhost
   - Backend API: http://localhost:3000

### Comandos útiles

```bash
# Ejecutar en segundo plano
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down

# Reconstruir imágenes
docker-compose up --build

# Ver estado de servicios
docker-compose ps
```

### Arquitectura

- **Frontend**: Angular + Nginx (Puerto 80)
- **Backend**: Node.js + Express (Puerto 3000)
- **Base de datos**: PostgreSQL en Neon.tech (Externo)

### Variables de entorno

El archivo `server/.env` debe contener:
```
DATABASE_URL=postgresql://user:pass@host/db?sslmode=require
NODE_ENV=production
```

### Healthchecks

Ambos servicios incluyen healthchecks para monitoreo:
- Frontend: Verifica que Nginx responda
- Backend: Verifica que la API responda

### Producción

Para producción, considera:
1. Usar un reverse proxy (Nginx/Traefik)
2. Configurar HTTPS/SSL
3. Usar secrets para variables sensibles
4. Configurar logging centralizado