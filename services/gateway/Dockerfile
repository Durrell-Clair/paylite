# services/billing/Dockerfile   (contexte de build = racine du dépôt)
FROM node:22-alpine
WORKDIR /app
COPY shared ./shared
COPY services/gateway ./services/gateway
WORKDIR /app/services/gateway
# dossier des PDF créé et donné à l'utilisateur "node" (le conteneur n'est PAS root)
RUN npm ci --omit=dev && mkdir -p /data/receipts && chown -R node:node /data/receipts
USER node
EXPOSE 3000
CMD ["node", "src/index.js"]
