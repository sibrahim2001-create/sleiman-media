FROM node:22-alpine AS bau
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
COPY --from=bau /app/package.json /app/package-lock.json /app/next.config.mjs ./
COPY --from=bau /app/node_modules ./node_modules
COPY --from=bau /app/public ./public
COPY --from=bau --chown=node:node /app/.next ./.next
USER node
EXPOSE 3000
# FORM_ENDPOINT wird erst beim Start gelesen: docker run -e FORM_ENDPOINT=... (siehe README_UMZUG.md)
CMD ["node", "node_modules/next/dist/bin/next", "start", "-H", "0.0.0.0", "-p", "3000"]
