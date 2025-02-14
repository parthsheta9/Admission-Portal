FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build


# stage 2

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html

COPY nginx.conf /etc/nginx/nginx.conf

ENV PORT 80
EXPOSE $PORT