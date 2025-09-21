// src/pages/api/progress/get.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { connectToMongo } from '../../../lib/mongodb';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const db = await connectToMongo();
    const progressList = await db.collection('progress').find({}).toArray();
    res.status(200).json(progressList ?? []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
