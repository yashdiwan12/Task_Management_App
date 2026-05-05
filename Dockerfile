# Build stage
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy the package.json from the client folder
COPY client/package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the client source code
COPY client/ ./

# Build the React app for production
RUN npm run build

# Serve stage
FROM nginx:alpine

# Copy the built assets from the builder stage to Nginx's default public folder
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 to the outside
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
