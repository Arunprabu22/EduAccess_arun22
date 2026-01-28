import app from '../server/index.js';

export default async function handler(req, res) {
  // Pass the request to the Express app
  // This allows the Express app to handle routing
  app(req, res);
}
