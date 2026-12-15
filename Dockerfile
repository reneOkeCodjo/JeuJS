FROM php:8.2-cli

RUN docker-php-ext-install pdo

WORKDIR /app
COPY . .

EXPOSE 10000
CMD ["php", "-S", "0.0.0.0:10000", "-t", "."]