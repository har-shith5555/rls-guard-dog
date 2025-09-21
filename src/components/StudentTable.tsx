import React, { useState } from "react";

export default function StudentTable({ students, onSave }: any) {
  const [editableScores, setEditableScores] = useState<any>({});
  const [editableRemarks, setEditableRemarks] = useState<any>({});

  const handleChangeScore = (id: string, value: number) => {
    setEditableScores({ ...editableScores, [id]: value });
  };

  const handleChangeRemarks = (id: string, value: string) => {
    setEditableRemarks({ ...editableRemarks, [id]: value });
  };

  const handleSave = (student: any) => {
    const score = editableScores[student.id] ?? student.score;
    const remarks = editableRemarks[student.id] ?? student.remarks;
    onSave(student, score, remarks);
  };

  if (!students || students.length === 0) return <div className="text-gray-500 mt-4">No records found</div>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white shadow rounded overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-2 px-4 text-left">Student Name</th>
            <th className="py-2 px-4 text-left">Classroom</th>
            <th className="py-2 px-4 text-left">Score</th>
            <th className="py-2 px-4 text-left">Remarks</th>
            <th className="py-2 px-4 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student: any) => (
            <tr key={student.id} className="border-b hover:bg-gray-50">
              <td className="py-2 px-4">{student.student_name}</td>
              <td className="py-2 px-4">{student.classroom_id}</td>
              <td className="py-2 px-4">
                <input
                  type="number"
                  value={editableScores[student.id] ?? student.score}
                  onChange={(e) => handleChangeScore(student.id, Number(e.target.value))}
                  className="border px-2 py-1 rounded w-20"
                  placeholder="Score"
                />
              </td>
              <td className="py-2 px-4">
                <input
                  type="text"
                  value={editableRemarks[student.id] ?? student.remarks}
                  onChange={(e) => handleChangeRemarks(student.id, e.target.value)}
                  className="border px-2 py-1 rounded w-full"
                  placeholder="Remarks"
                />
              </td>
              <td className="py-2 px-4">
                <button
                  onClick={() => handleSave(student)}
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                >
                  Save
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
