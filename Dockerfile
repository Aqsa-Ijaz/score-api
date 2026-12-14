FROM node:26-alpine
WORKDIR /app
COPY package.json index.js index.test.js ./
CMD ["npm", "test"]