import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}

      <div className="w-64 bg-black text-white p-6">
        <h1 className="text-2xl font-bold mb-10">
          Admin Panel
        </h1>

        <div className="space-y-4">
          <Link
            to="/admin/products"
            className="block"
          >
            Products
          </Link>

          <Link
            to="/admin/orders"
            className="block"
          >
            Orders
          </Link>

          <Link
            to="/admin/users"
            className="block"
          >
            Users
          </Link>
        </div>
      </div>

      {/* Content */}

      <div className="flex-1 p-10 bg-gray-100">
        <h1 className="text-4xl font-bold mb-8">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold">
              Products
            </h2>

            <p className="text-3xl mt-4">
              20
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold">
              Orders
            </h2>

            <p className="text-3xl mt-4">
              12
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold">
              Users
            </h2>

            <p className="text-3xl mt-4">
              15
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;