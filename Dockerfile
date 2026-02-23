FROM node:20.10.0-alpine3.18

EXPOSE 3000
ENV PORT 3000
ENV NODE_ENV=production

WORKDIR /home/nextjs/app

COPY .next .next
COPY public public
COPY package.json yarn.lock ./
COPY node_modules node_modules
COPY .env.* ./

CMD [ "yarn", "start" ]