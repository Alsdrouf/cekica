# syntax=docker/dockerfile:1

FROM node:24-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS deps
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --ignore-scripts

# Used by docker-compose.dev.yml only.
FROM deps AS dev
ARG API_URL=http://cekica-api:4000
ENV API_URL=$API_URL
COPY . .
EXPOSE 3000
CMD ["npx", "next", "dev"]

FROM deps AS builder
ARG API_URL=http://cekica-api:4000
ENV API_URL=$API_URL STANDALONE=1
COPY . .
RUN npx next build

FROM base AS runner
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
COPY --from=builder /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
