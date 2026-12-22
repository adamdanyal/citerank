# syntax=docker/dockerfile:1

# The platform's own web/Dockerfile copies a standalone build that its Next
# config never produces, so the app is built and started here with next start.

FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

FROM node:20-alpine AS build
WORKDIR /app
# The platform's own CI gives the build this much memory.
ENV NEXT_TELEMETRY_DISABLED=1 NODE_OPTIONS=--max-old-space-size=6144
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Our name and addresses go onto the copy before it is built. In paid mode the
# app otherwise sends people to the platform owners' own API address.
ARG BRAND_APP_URL
ARG BRAND_API_URL
COPY --from=brand . /brand
RUN BRAND_APP_URL=$BRAND_APP_URL BRAND_API_URL=$BRAND_API_URL node /brand/apply-brand.mjs --target web src messages public

# The settings file is lent to this one step and kept in no layer. Next fixes the
# public values into the browser code, and loads modules that refuse to start
# without the secret ones. Docker leaves a secret out of its cache key, so the
# stamp of the public values (made by write-env.sh) is named here: without it a
# changed public setting would silently reuse the previous build.
# The types are checked here, by themselves, and the build below is told so.
# Checked inside the build, as Next does unless told otherwise, the check and
# the build hold their memory at once: more than the builder is given
# (deploy.sh), and the build is killed. `next typegen` writes the route types
# the build would have written before its own check.
RUN --mount=type=secret,id=web_env,target=/app/.env yarn next typegen && yarn typecheck && rm -f tsconfig.tsbuildinfo

ARG PUBLIC_SETTINGS_STAMP
RUN --mount=type=secret,id=web_env,target=/app/.env PUBLIC_SETTINGS_STAMP=$PUBLIC_SETTINGS_STAMP TYPES_CHECKED=1 yarn build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000
COPY --from=build --chown=node:node /app ./
USER node
EXPOSE 3000
CMD ["yarn", "start"]
