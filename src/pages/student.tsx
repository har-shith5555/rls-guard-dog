import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

interface Progress {
  id: string;
  student_id: string;
  classroom_id: string;
  score: number;
  remarks: string;
  created_at: string;
  student_name: string;
}

export default function StudentDashboard() {
  const [progress, setProgress] = useState<Progress | null>(null);
  const [loading, setLoading] = useState(true);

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
        .eq("student_id", user.id)
        .single();

      if (error) throw error;
      setProgress(data);
    } catch (err) {
      console.error("Error fetching progress:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-10 text-gray-500">Loading...</div>;
  if (!progress) return <div className="text-center mt-10 text-gray-500">No record found</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">My Progress</h1>

      <div className="bg-white shadow-md rounded p-6 max-w-xl mx-auto">
        <p className="text-gray-600 mb-2"><span className="font-semibold">Name:</span> {progress.student_name}</p>
        <p className="text-gray-600 mb-2"><span className="font-semibold">Classroom:</span> {progress.classroom_id}</p>
        <p className="text-gray-600 mb-2"><span className="font-semibold">Score:</span> 
          <span className={`ml-1 font-semibold ${progress.score < 40 ? "text-red-500" : "text-green-600"}`}>
            {progress.score}
          </span>
        </p>
        <p className="text-gray-600 mb-2"><span className="font-semibold">Remarks:</span> {progress.remarks}</p>
        <p className="text-gray-500 text-sm mt-4">Record updated at: {new Date(progress.created_at).toLocaleString()}</p>
      </div>
    </div>
  );
}
