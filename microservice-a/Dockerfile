FROM node:20-alpine

WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps --verbose

# Copy all source code
COPY . .

# Expose NestJS default port
EXPOSE 3000

CMD ["npm", "run", "start:dev"]
