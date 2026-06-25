FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN mkdir -p uploads/pan-cards uploads/gst-certificates uploads/hotel-images uploads/vouchers
EXPOSE 5000
CMD ["npm", "start"]
