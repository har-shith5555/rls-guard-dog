import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

interface Progress {
  id: string;
  student_id: string;
  student_name: string;
  classroom_id: string;
  school_id: string;
  score: number;
  remarks: string;
  teacher_id: string;
  details: any;
  created_at: string;
}

export default function TeacherDashboard() {
  const [students, setStudents] = useState<Progress[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedScore, setEditedScore] = useState<number | "">("");
  const [editedRemarks, setEditedRemarks] = useState<string>("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) return;

      const { data, error } = await supabase
        .from("progress")
        .select("*")
        .eq("teacher_id", user.id);

      if (error) throw error;
      setStudents(data as Progress[] || []);
    } catch (err) {
      console.error("Error fetching progress:", err);
    } finally {
      setLoading(false);
    }
  };

  const startEditing = (student: Progress) => {
    setEditingId(student.id);
    setEditedScore(student.score);
    setEditedRemarks(student.remarks);
  };

  const saveChanges = async (student: Progress) => {
    try {
      const scoreToSave = editedScore === "" ? 0 : editedScore;

      const { error } = await supabase
        .from("progress")
        .update({ score: scoreToSave, remarks: editedRemarks })
        .eq("id", student.id);

      if (error) throw error;

      await fetch("/api/calculate-class-average", {
        method: "POST",
        body: JSON.stringify({ classroom_id: student.classroom_id }),
      });

      setEditingId(null);
      setEditedScore("");
      setEditedRemarks("");
      fetchProgress();
    } catch (err) {
      console.error("Error saving changes:", err);
    }
  };

  const filteredStudents = students.filter((s) =>
    s.student_name.toLowerCase().includes(search.toLowerCase())
  );

  const avgScore =
    students.length > 0
      ? Math.round(students.reduce((sum, s) => sum + s.score, 0) / students.length)
      : 0;
  const maxScore =
    students.length > 0 ? Math.max(...students.map((s) => s.score)) : 0;
  const minScore =
    students.length > 0 ? Math.min(...students.map((s) => s.score)) : 0;

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Teacher Dashboard</h1>

      {/* Analytics */}
      <div className="mb-4 flex gap-4">
        <div className="p-2 border rounded">Average Score: {avgScore}</div>
        <div className="p-2 border rounded">Highest Score: {maxScore}</div>
        <div className="p-2 border rounded">Lowest Score: {minScore}</div>
      </div>

      {/* Search */}
      <div className="mb-4">
        <label htmlFor="search" className="sr-only">
          Search student
        </label>
        <input
          id="search"
          type="text"
          placeholder="Search student"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 w-full"
        />
      </div>

      <table className="table-auto border-collapse border border-gray-300 w-full">
        <thead>
          <tr>
            <th className="border p-2">Student ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Classroom ID</th>
            <th className="border p-2">Score</th>
            <th className="border p-2">Remarks</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((s) => (
              <tr key={s.id}>
                <td className="border p-2">{s.student_id}</td>
                <td className="border p-2">{s.student_name}</td>
                <td className="border p-2">{s.classroom_id}</td>
                <td
                  className="border p-2"
                  style={{ color: s.score < 40 ? "red" : "black" }}
                >
                  {editingId === s.id ? (
                    <>
                      <label htmlFor={`score-${s.id}`} className="sr-only">
                        Score for {s.student_name}
                      </label>
                      <input
                        id={`score-${s.id}`}
                        type="number"
                        value={editedScore}
                        onChange={(e) =>
                          setEditedScore(
                            e.target.value === "" ? "" : Number(e.target.value)
                          )
                        }
                        className="border p-1 w-16"
                      />
                    </>
                  ) : (
                    s.score
                  )}
                </td>
                <td className="border p-2">
                  {editingId === s.id ? (
                    <>
                      <label htmlFor={`remarks-${s.id}`} className="sr-only">
                        Remarks for {s.student_name}
                      </label>
                      <input
                        id={`remarks-${s.id}`}
                        type="text"
                        value={editedRemarks}
                        onChange={(e) => setEditedRemarks(e.target.value)}
                        className="border p-1 w-full"
                      />
                    </>
                  ) : (
                    s.remarks
                  )}
                </td>
                <td className="border p-2">
                  {editingId === s.id ? (
                    <button
                      onClick={() => saveChanges(s)}
                      className="bg-green-500 text-white px-2 py-1 rounded mr-2"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => startEditing(s)}
                      className="bg-blue-500 text-white px-2 py-1 rounded"
                    >
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="text-center p-4">
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
