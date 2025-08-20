# --- Base image
ARG NODE_VERSION=16.18
FROM node:${NODE_VERSION}-alpine

# --- Environment variables
ARG NODE_ENVIRONMENT=production
ENV NODE_ENV=${NODE_ENVIRONMENT}
ENV PORT=1337
ENV HOME=/app

# --- Container configuration
WORKDIR ${HOME}

# --- Dependencies
COPY package.json package-lock.json ./
RUN npm ci
COPY ./ ./

# --- Build project
RUN npm run build

# --- Serve traffic
EXPOSE ${PORT}
CMD ["npm", "run", "start"]