# Stage 1: collect only the website files
FROM alpine:3.22 AS build
WORKDIR /site
COPY . .
RUN rm -rf nginx Dockerfile

# Stage 2: serve the files with nginx
FROM nginx:1.28-alpine
ENV PORT=80
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /site /usr/share/nginx/html
