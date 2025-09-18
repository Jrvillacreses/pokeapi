FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files and install
COPY package*.json ./
RUN npm install --production

# Copy application source
COPY . .

EXPOSE 3000

CMD ["node", "src/index.js"]
