# Stage 1: Build the React application
FROM node:18-alpine AS build-stage

WORKDIR /app

# Copy package.json and optionally package-lock.json from the frontend directory in the build context
COPY frontend/package*.json ./
RUN npm install

# Copy all frontend source code from the frontend directory in the build context
COPY frontend/. .

# Set environment variables for Vite build
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:stable-alpine AS production-stage

# Copy Nginx configuration (optional, if you have custom config)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build-stage /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
