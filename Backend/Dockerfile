FROM node:22-alpine

# Match local npm version
RUN npm install -g npm@11.10.0

WORKDIR /app

COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

COPY . .

EXPOSE 8080

CMD ["npm", "start"]