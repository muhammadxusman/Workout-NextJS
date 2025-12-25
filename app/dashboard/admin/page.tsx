export default function AdminDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      <p className="mt-2">
        Welcome Admin 👑
      </p>

      <ul className="mt-4 list-disc ml-5">
        <li>Approve users</li>
        <li>Assign trainers</li>
        <li>View system overview</li>
      </ul>
    </div>
  );
}
