FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --legacy-peer-deps --verbose

COPY . .

EXPOSE 3001

CMD ["npm", "run", "start:dev"]
