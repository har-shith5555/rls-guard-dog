import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

type UserRole = "teacher" | "student" | null;

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [role, setRole] = useState<UserRole>(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [students, setStudents] = useState<any[]>([]);
  const [studentData, setStudentData] = useState<any>(null);

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session?.user) {
        setUser(session.user);
        fetchRole(session.user.id);
      }
    };
    checkUser();
  }, []);

  // Fetch role and relevant data
  const fetchRole = async (userId: string) => {
    const { data, error } = await supabase
      .from("users")
      .select("role")
      .eq("id", userId)
      .single();

    if (error || !data) {
      setRole(null);
      return;
    }

    setRole(data.role);

    if (data.role === "teacher") fetchStudents(userId);
    if (data.role === "student") fetchStudent(userId);
  };

  // Teacher: fetch all students
  const fetchStudents = async (teacherId: string) => {
    const { data } = await supabase
      .from("progress")
      .select("*")
      .eq("teacher_id", teacherId);

    if (data) setStudents(data);
  };

  // Student: fetch own record
  const fetchStudent = async (studentId: string) => {
    const { data } = await supabase
      .from("progress")
      .select("*")
      .eq("student_id", studentId)
      .single();

    if (data) setStudentData(data);
  };

  // Teacher: save updated score/remarks
  const handleSave = async (
    studentId: string,
    score: number,
    remarks: string
  ) => {
    await supabase
      .from("progress")
      .update({ score, remarks })
      .eq("id", studentId);
    fetchStudents(user.id);
  };

  // Login
  const handleLogin = async () => {
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) alert(error.message);
    else if (data.user) {
      setUser(data.user);
      fetchRole(data.user.id);
    }
    setLoading(false);
  };

  // Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setRole(null);
    setStudents([]);
    setStudentData(null);
  };

  // Show login form if not logged in
  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        <h1>Login</h1>

        <div style={{ marginBottom: "1rem" }}>
          <label htmlFor="email" style={{ display: "block", marginBottom: 4 }}>
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            title="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label
            htmlFor="password"
            style={{ display: "block", marginBottom: 4 }}
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            title="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button onClick={handleLogin} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    );
  }

  // Dashboard view after login
  return (
    <div style={{ textAlign: "center", marginTop: 30 }}>
      <h1>Welcome, {user.email}</h1>
      <button onClick={handleLogout}>Logout</button>

      {/* Teacher Dashboard */}
      {role === "teacher" && (
        <div style={{ marginTop: 20 }}>
          <h2>Teacher Dashboard</h2>
          {students.length === 0 ? (
            <p>No students found</p>
          ) : (
            <table
              border={1}
              cellPadding={5}
              style={{ margin: "0 auto", marginTop: 10 }}
            >
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Score</th>
                  <th>Remarks</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td>{s.student_name}</td>
                    <td>
                      <label htmlFor={`score-${s.id}`} className="sr-only">
                        Score for {s.student_name}
                      </label>
                      <input
                        id={`score-${s.id}`}
                        type="number"
                        defaultValue={s.score}
                        title={`Score for ${s.student_name}`}
                        onChange={(e) => (s.score = Number(e.target.value))}
                      />
                    </td>
                    <td>
                      <label htmlFor={`remarks-${s.id}`} className="sr-only">
                        Remarks for {s.student_name}
                      </label>
                      <input
                        id={`remarks-${s.id}`}
                        type="text"
                        defaultValue={s.remarks}
                        title={`Remarks for ${s.student_name}`}
                        onChange={(e) => (s.remarks = e.target.value)}
                      />
                    </td>
                    <td>
                      <button
                        onClick={() =>
                          handleSave(s.id, s.score, s.remarks)
                        }
                      >
                        Save
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Student Dashboard */}
      {role === "student" && studentData && (
        <div style={{ marginTop: 20 }}>
          <h2>Student Dashboard</h2>
          <p>Name: {studentData.student_name}</p>
          <p>Classroom: {studentData.classroom_id}</p>
          <p>Score: {studentData.score}</p>
          <p>Remarks: {studentData.remarks}</p>
        </div>
      )}

      {/* Unauthorized */}
      {!role && <p>Unauthorized</p>}
    </div>
  );
}
