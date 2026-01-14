# 1. ใช้ Node.js version 20 แบบน้ำหนักเบา (alpine)
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package manifests first and install only production deps
COPY package*.json ./
RUN npm install --production --silent

# Copy app sources
COPY . .

# Set production env
ENV NODE_ENV=production

# Application port
EXPOSE 3000

# Start the app
CMD ["node", "server.js"]