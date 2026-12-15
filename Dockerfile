# Un solo contenedor: compila el dashboard y lo sirve el backend (FastAPI) en el mismo origen.
FROM node:22-slim AS web
WORKDIR /w
COPY dashboard/package*.json ./
RUN npm ci
COPY dashboard/ ./
# API en el mismo origen: rutas relativas (/api/...)
RUN printf 'VITE_API_URL=\nVITE_API_BASE=\nVITE_USE_MOCK=false\n' > .env.production.local && npm run build

FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY backend ./backend
COPY --from=web /w/dist ./dashboard/dist
ENV PYTHONUNBUFFERED=1
CMD ["sh", "-c", "uvicorn backend.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
