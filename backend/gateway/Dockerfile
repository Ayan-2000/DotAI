FROM node:22-slim

WORKDIR /app/backend

COPY backend/package*.json ./
RUN npm i

COPY backend/gateway/package*.json ./gateway/
RUN npm ci --prefix gateway

COPY backend/gateway/ ./gateway/
COPY backend/shared/ ./shared/

EXPOSE 3000
CMD ["node", "gateway/index.js"]
