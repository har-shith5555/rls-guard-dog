export default function Sidebar() {
  return (
    <div className="w-64 bg-white shadow h-screen p-6">
      <h1 className="text-xl font-bold mb-6">Dashboard</h1>
      <ul className="space-y-3">
        <li className="hover:text-blue-600 cursor-pointer">Home</li>
        <li className="hover:text-blue-600 cursor-pointer">Classrooms</li>
        <li className="hover:text-blue-600 cursor-pointer">Analytics</li>
        <li className="hover:text-blue-600 cursor-pointer">Reports</li>
      </ul>
    </div>
  );
}
