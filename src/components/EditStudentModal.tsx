import * as Dialog from '@radix-ui/react-dialog';
import { useState } from 'react';

interface ModalProps {
  student: any;
  open: boolean;
  onClose: () => void;
  onSave: (score: number, remarks: string) => void;
}

export default function EditStudentModal({ student, open, onClose, onSave }: ModalProps) {
  const [score, setScore] = useState(student.score);
  const [remarks, setRemarks] = useState(student.remarks);

  return (
    <Dialog.Root open={open} onOpenChange={onClose}>
      <Dialog.Overlay className="fixed inset-0 bg-black/30" />
      <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">{student.student_name}</h2>
        <label htmlFor="score" className="block mb-2">Score</label>
        <input
          id="score"
          type="number"
          value={score}
          onChange={(e) => setScore(Number(e.target.value))}
          className="w-full p-2 mb-4 border rounded focus:ring-2 focus:ring-blue-400"
        />
        <label htmlFor="remarks" className="block mb-2">Remarks</label>
        <input
          id="remarks"
          type="text"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          className="w-full p-2 mb-4 border rounded focus:ring-2 focus:ring-blue-400"
        />
        <div className="flex justify-end gap-2">
          <button className="px-4 py-2 rounded bg-gray-300" onClick={onClose}>Cancel</button>
          <button
            className="px-4 py-2 rounded bg-blue-500 text-white"
            onClick={() => onSave(score, remarks)}
          >
            Save
          </button>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}
