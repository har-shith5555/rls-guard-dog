import { supabase } from "../lib/supabaseClient";

export default function Navbar() {
  return (
    <nav className="bg-white shadow p-4 flex justify-between">
      <h1 className="font-bold text-xl">School Dashboard</h1>
      <button
        onClick={() => supabase.auth.signOut()}
        className="text-red-500 hover:text-red-700"
      >
        Logout
      </button>
    </nav>
  );
}
