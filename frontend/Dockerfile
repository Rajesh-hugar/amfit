# build stage
FROM node:18-alpine as build
WORKDIR /app
# copy package files first to leverage Docker cache
COPY package*.json package-lock.json ./
# Use npm ci for reproducible installs and include devDependencies so build tools like vite are available
# --legacy-peer-deps kept to match original intent
RUN npm ci --legacy-peer-deps --include=dev
COPY . .
RUN npm run build

# production stage
FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]