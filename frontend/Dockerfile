FROM debian:latest

WORKDIR /app

RUN apt-get update && apt-get -y upgrade
RUN apt-get install -y curl unzip 
RUN curl -fsSL https://bun.sh/install | bash
RUN /root/.bun/bin/bun i -g serve

COPY ./frontend/index.html .
COPY ./frontend/assets ./assets

EXPOSE 8080

CMD ["/root/.bun/bin/bunx", "--bun", "serve", "-p", "8080"]


