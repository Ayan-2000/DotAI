FROM node:22-slim

WORKDIR /app

COPY backend/package*.json ./backend/
RUN npm ci --prefix ./backend

COPY backend/services/auth/package*.json ./backend/services/auth/
RUN npm ci --prefix ./backend/services/auth

COPY backend/shared/ ./backend/shared/
COPY backend/services/auth/ ./backend/services/auth/

EXPOSE 3001
CMD ["node", "backend/services/auth/index.js"]