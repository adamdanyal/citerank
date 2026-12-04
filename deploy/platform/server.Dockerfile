# syntax=docker/dockerfile:1

# The platform's API server, as its own Dockerfile builds it, with two changes:
# our name is put on the copy before it starts, and pm2 comes from the lock
# file instead of a fresh global install.

FROM node:24
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

ARG BRAND_APP_URL
ARG BRAND_API_URL
COPY --from=brand . /brand
RUN BRAND_APP_URL=$BRAND_APP_URL BRAND_API_URL=$BRAND_API_URL node /brand/apply-brand.mjs --target server src messages

ENV NODE_ENV=production
EXPOSE 80
CMD ["node_modules/.bin/pm2-runtime", "start", "src/server.js"]
