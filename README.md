# App de notas

Proyecto integral de Tecnologías de Dispositivos Móviles: Next.js 16, TypeScript, Tailwind CSS,
PostgreSQL y Drizzle ORM. CRUD de notas con usuarios (cada quien ve solo sus notas),
búsqueda por URL, geolocalización y PWA instalable.

## Cómo correrla (Windows / PowerShell)

```powershell
# 1. Base de datos en Docker (puerto 5433)
docker run --name notas-db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=notas -p 5433:5432 -v notas-data:/var/lib/postgresql/data -d postgres:17

# 2. Proyecto
Copy-Item .env.example .env
npm install
npx drizzle-kit push      # crea las tablas usuarios, sesiones y notas
npx tsx db/seed.ts        # usuario demo@notas.com / demo1234 con 3 notas
npm run dev               # http://localhost:3000
```

Tras reiniciar la computadora: abre Docker Desktop y ejecuta `docker start notas-db`.

## En el celular (PWA)

```powershell
npm run build
npm start
cloudflared tunnel --url http://localhost:3000   # en otra terminal
```

Abre la URL `https://...trycloudflare.com` en Chrome del celular → menú ⋮ → Instalar app.

## Revisión desde Cliente_A

Ver `docs/etapa7-cliente-a.md`.
