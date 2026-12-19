import { useGetAdminUsersQuery } from "../../pages/auth/authApi";

function AdminUsers() {
  const { data: users, isLoading, isError } = useGetAdminUsersQuery();

  if (isLoading) {
    return <p className="p-5">İstifadəçilər yüklənir...</p>;
  }

  if (isError) {
    return (
      <p className="p-5 text-red-500">
        İstifadəçiləri yükləmək mümkün olmadı. Admin girişini yoxlayın.
      </p>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-slate-800">İstifadəçilər</h1>

      <div className="overflow-x-auto rounded-xl bg-white p-5 shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-slate-500">
              <th className="p-3">Ad</th>
              <th className="p-3">Soyad</th>
              <th className="p-3">Email</th>
            </tr>
          </thead>

          <tbody>
            {users?.length ? (
              users.map((user) => (
                <tr key={user.id} className="border-b">
                  <td className="p-3">{user.name}</td>
                  <td className="p-3">{user.surname}</td>
                  <td className="p-3">{user.email}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="p-5 text-center text-slate-500">
                  Hələ qeydiyyatdan keçən istifadəçi yoxdur.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminUsers;
