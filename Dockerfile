FROM node:26-alpine
WORKDIR /app
COPY package.json index.js index.test.js server.js ./
ENV HOST=0.0.0.0
EXPOSE 3000
CMD ["node", "server.js"]