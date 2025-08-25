FROM node:22-alpine

# Set the working directory inside the container
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./

RUN npm ci

# Copy the Next.js project
COPY . .

# Start Next.js in dev mode
CMD ["npm", "run", "dev"]