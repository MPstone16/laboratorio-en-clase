FROM debian:latest

WORKDIR /app

RUN apt-get update && apt-get -y upgrade
RUN apt-get install -y curl unzip
RUN curl -fsSL https://bun.sh/install | bash

COPY . .

RUN /root/.bun/bin/bun install
RUN /root/.bun/bin/bun build.js

EXPOSE 8080

CMD ["/root/.bun/bin/bun", "dist/index.js"]
