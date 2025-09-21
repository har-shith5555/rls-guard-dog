// src/pages/api/progress/update.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { connectToMongo } from '../../../lib/mongodb';
import { ObjectId } from 'mongodb';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { _id, score, remarks } = req.body;
    if (!_id) return res.status(400).json({ error: 'Missing _id' });

    const db = await connectToMongo();
    await db.collection('progress').updateOne(
      { _id: new ObjectId(_id) },
      { $set: { score, remarks, updatedAt: new Date() } }
    );

    res.status(200).json({ message: 'Updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
