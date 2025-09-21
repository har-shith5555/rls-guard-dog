// src/pages/api/progress/add.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { connectToMongo } from '../../../lib/mongodb';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { studentId, classroomId, score, remarks } = req.body;
    if (!studentId || !classroomId) return res.status(400).json({ error: 'Missing fields' });

    const db = await connectToMongo();
    const result = await db.collection('progress').insertOne({
      studentId,
      classroomId,
      score: score || 0,
      remarks: remarks || '',
      createdAt: new Date(),
    });

    res.status(201).json({ message: 'Added successfully', id: result.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
