FROM node:24-bookworm-slim AS deps
WORKDIR /app/sistema
COPY sistema/package.json sistema/package-lock.json* ./
RUN npm install --no-audit --no-fund

FROM node:24-bookworm-slim AS builder
WORKDIR /app/sistema
COPY --from=deps /app/sistema/node_modules ./node_modules
COPY sistema/ ./
RUN npm run build

FROM node:24-bookworm-slim AS runner
WORKDIR /app/sistema
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

RUN groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 nextjs \
  && mkdir -p /app/database \
  && chown -R nextjs:nodejs /app

COPY --from=builder /app/sistema/.next/standalone ./
COPY --from=builder /app/sistema/.next/static ./.next/static
COPY --from=builder /app/sistema/public ./public
COPY --from=builder /app/sistema/migrations ./migrations
COPY --from=builder /app/sistema/scripts ./scripts

USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
