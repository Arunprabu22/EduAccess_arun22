import app, { connectDB } from '../server/index.js';

export default async function handler(req, res) {
  // Ensure DB connection is established
  await connectDB();
  
  // Pass the request to the Express app
  app(req, res);
}
