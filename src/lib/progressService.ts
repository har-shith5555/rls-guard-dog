import { supabase } from "./supabaseClient";

export interface Progress {
  id: string;
  student_id: string;
  student_name: string;
  classroom_id: string;
  score: number;
  remarks: string;
  teacher_id: string; // Added teacher_id to the interface
}

export async function fetchTeacherProgress(userId: string): Promise<{ data: Progress[] | null; error: any }> {
  const { data, error } = await supabase
    .from<Progress>("progress")
    .select("*")
    .eq("teacher_id", userId);

  return { data, error };
}

export async function updateProgress(id: string, score: number | null, remarks: string): Promise<{ error: any }> {
  const { error } = await supabase
    .from("progress")
    .update({ score: score, remarks: remarks })
    .eq("id", id);

  return { error };
}
