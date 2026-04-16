# syntax=docker/dockerfile:1.7

FROM composer:2 AS deps
WORKDIR /app
COPY composer.json composer.lock* ./
RUN composer install --no-interaction --no-progress --prefer-dist --ignore-platform-reqs

FROM php:8.3-cli-alpine AS dev
WORKDIR /app
RUN apk add --no-cache curl \
 && docker-php-ext-install pdo pdo_mysql \
 && adduser -D -u 1001 app
COPY --from=deps /app/vendor ./vendor
COPY . .
RUN chown -R app:app /app
USER app
EXPOSE 8080
# Usa o servidor embutido do PHP com `public/index.php` como router (single entry point).
CMD ["php", "-S", "0.0.0.0:8080", "-t", "public", "public/index.php"]
