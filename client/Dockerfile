FROM node:22-slim

WORKDIR /app

COPY client/package*.json ./
RUN npm i

COPY client/ ./

EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
