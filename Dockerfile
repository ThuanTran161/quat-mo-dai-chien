FROM node:24-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --chown=node:node public ./public
COPY --chown=node:node shared ./shared
COPY --chown=node:node server ./server
COPY --chown=node:node server.mjs ./
RUN mkdir -p /app/data && chown node:node /app/data
USER node
ENV PORT=4173
EXPOSE 4173
VOLUME /app/data
CMD ["node","server.mjs"]
