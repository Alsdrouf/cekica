# syntax=docker/dockerfile:1

FROM node:24-alpine AS base
WORKDIR /app

FROM base AS deps
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# Used by docker-compose.dev.yml only.
FROM deps AS dev
COPY . .
CMD ["npm", "run", "dev"]

FROM deps AS builder
COPY . .
RUN npm run build && npm prune --omit=dev

FROM base AS runner
ENV NODE_ENV=production
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
COPY --from=builder /app/mods ./mods
COPY --from=builder /app/dist/src ./dist/src
# Le volume garde le propriétaire de ce dossier.
RUN mkdir storage && chown node:node storage
USER node
EXPOSE 4000
CMD ["node", "--disable-warning=ExperimentalWarning", "dist/src/main.js"]
