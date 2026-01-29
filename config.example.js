// Configuration exemple - NE CONTIENT PAS DE VRAIS SECRETS
// Copiez ce fichier vers config.js et remplissez avec vos vraies valeurs

const config = {
  // AWS credentials (utiliser IAM roles en production)
  awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID || "YOUR_ACCESS_KEY_HERE",
  awsSecretKey: process.env.AWS_SECRET_ACCESS_KEY || "YOUR_SECRET_KEY_HERE",

  // Database
  dbHost: process.env.DB_HOST || "localhost",
  dbPassword: process.env.DB_PASSWORD || "YOUR_DB_PASSWORD_HERE",

  // API Keys
  apiKey: process.env.API_KEY || "YOUR_API_KEY_HERE",

  // Slack webhook (pour notifications)
  slackWebhook: process.env.SLACK_WEBHOOK || "YOUR_SLACK_WEBHOOK_HERE"
};

module.exports = config;
