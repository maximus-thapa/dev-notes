# FROM node:24-alpine
# WORKDIR /app
# RUN corepack enable
# COPY package.json pnpm-lock.yaml ./
# RUN pnpm install --frozen-lockfile
# COPY . .
# RUN pnpm build
# EXPOSE 3000
# CMD ["pnpm", "start"]


# ----------------------
# Build stage
# ----------------------
FROM node:24-alpine AS builder

WORKDIR /app
RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

# ----------------------
# Production stage
# ----------------------
FROM node:24-alpine

WORKDIR /app
ENV NODE_ENV=production
RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --prod

# Copy only build output
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.* ./

EXPOSE 3000
CMD ["pnpm", "start"]
