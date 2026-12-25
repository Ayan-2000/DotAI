FROM node:22-slim

WORKDIR /app

COPY backend/services/agent/package*.json ./
RUN npm i

COPY backend/services/agent/ ./

EXPOSE 3002
CMD ["node", "index.js"]
