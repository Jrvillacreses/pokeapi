# pokeapi

Servidor Express que consulta la PokeAPI y permite filtrar pokémon por nombre.

## Requisitos
- Node.js 18 o superior (sólo necesario si no usas Docker)

## Instalación (local)
```pwsh
cd c:/2SI/github/pokeapi-25-26/pokeapi
npm install
```

## Ejecutar (local)
- Modo normal:
```pwsh
npm start
```

- Modo desarrollo (con recarga en caliente):
```pwsh
npm run dev
```

El servidor escucha por defecto en `http://localhost:3000`.

## Docker

Build y run con Docker (imagen basada en Node Alpine):

```pwsh
cd c:/2SI/github/pokeapi-25-26/pokeapi
docker build -t pokeapi-server:latest .
docker run -p 3000:3000 --rm pokeapi-server:latest
```

Con `docker-compose`:

```pwsh
docker-compose up --build
```

## Endpoints
- `GET /pokemon` — Lista los primeros 100 pokémon.
- `GET /pokemon?name=PIKACHU` — Intentará una búsqueda exacta; si no encuentra, devolverá coincidencias parciales por nombre (máx 50 resultados).

## Ejemplos
```pwsh
curl "http://localhost:3000/pokemon?name=pikachu"
curl "http://localhost:3000/pokemon"
```

## Configuración
- Puerto: usar la variable `PORT`.
```pwsh
$env:PORT=4000; npm start
```