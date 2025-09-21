import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import Sidebar from "./Sidebar";
import AnalyticsCards from "./AnalyticsCards";
import StudentTable from "./StudentTable";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function TeacherDashboard() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [classroomData, setClassroomData] = useState<any[]>([]);
  const [avgScore, setAvgScore] = useState(0);
  const [maxScore, setMaxScore] = useState(0);
  const [minScore, setMinScore] = useState(0);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from("progress")
      .select("*")
      .eq("teacher_id", user.id);

    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }

    if (data) {
      const formattedData = data.map((d: any) => ({
        ...d,
        score: Number(d.score),
      }));

      setStudents(formattedData);

      const scores = formattedData.map((d) => d.score);
      setAvgScore(scores.reduce((a, b) => a + b, 0) / scores.length || 0);
      setMaxScore(Math.max(...scores));
      setMinScore(Math.min(...scores));

      const classrooms: { [key: string]: number[] } = {};
      formattedData.forEach((d) => {
        if (!classrooms[d.classroom_id]) classrooms[d.classroom_id] = [];
        classrooms[d.classroom_id].push(d.score);
      });

      setClassroomData(
        Object.entries(classrooms).map(([classroom_id, scores]) => ({
          classroom_id,
          averageScore: scores.reduce((a, b) => a + b, 0) / scores.length,
        }))
      );
    }

    setLoading(false);
  };

  const handleSave = async (student: any, score: number, remarks: string) => {
    const { error } = await supabase
      .from("progress")
      .update({ score, remarks })
      .eq("id", student.id);

    if (error) console.error(error);
    else fetchStudents();
  };

  if (loading) return <div className="text-center mt-10 text-gray-500">Loading...</div>;

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">Teacher Dashboard</h1>

        <AnalyticsCards avgScore={avgScore} maxScore={maxScore} minScore={minScore} />

        <div className="mb-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={classroomData}>
              <XAxis dataKey="classroom_id" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="averageScore" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <StudentTable students={students} onSave={handleSave} />
      </main>
    </div>
  );
}
