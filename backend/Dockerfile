FROM node:20-alpine

# FFmpeg para compactacao automatica das gravacoes de sessoes remotas em MP4 H.264 (Ciclo #79)
RUN apk add --no-cache ffmpeg

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY src ./src
COPY public ./public

# Prepara diretorio de gravacoes criptografadas com permissao para o usuario nao-root node (Ciclo #78)
RUN mkdir -p /var/lib/pulso-rmm/recordings && chown -R node:node /var/lib/pulso-rmm/recordings

# Executa como usuario nao-root por seguranca (@security & @devops)
USER node

# Limita heap V8 para preservar RAM em VPS compartilhada (Ciclo #104.2)
ENV NODE_OPTIONS="--max-old-space-size=448"

EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:4000/api/health || exit 1

CMD ["node", "src/server.js"]
