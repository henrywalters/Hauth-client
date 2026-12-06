FROM node:26-alpine AS build
WORKDIR /src/Hauth-client
COPY --from=hauth-lib / /src/hauth-lib
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG VUE_APP_API_ROOT VUE_APP_HAUTH_ISSUER VUE_APP_HAUTH_DOCS
RUN npm run build

FROM nginxinc/nginx-unprivileged:alpine
COPY <<'CONF' /etc/nginx/conf.d/default.conf
server {
    listen 8080;
    root /usr/share/nginx/html;
    server_tokens off;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location = /index.html {
        add_header Cache-Control "no-cache";
    }

    location ~* \.(?:js|css|woff2?|ttf|eot|svg|png|jpe?g|gif|ico|webp)$ {
        try_files $uri =404;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
}
CONF
COPY --from=build /src/Hauth-client/dist /usr/share/nginx/html
EXPOSE 8080
