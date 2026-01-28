import { Outlet, Link } from "react-router-dom";
import { useState } from "react";

const AdminLayout = () => {
  const [open, setOpen] = useState(false);
   
  return (
    <div className="flex min-h-screen">
      {/* Mobile Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          w-64 bg-black text-white p-6
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:block
        `}
      >
        <h2 className="flex items-center gap-4 mb-6 text-xl font-bold"><i className="block fa-solid fa-x lg:hidden"  onClick={() => setOpen(false)}></i>Admin Panel</h2>

        <nav>
          <ul className="flex flex-col pl-5 space-y-4 list-disc">
            <li>
              <Link to="/admin">
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/admin/add-product" onClick={() => setOpen(false)}>
                Add Product
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 bg-gray-100 ">
        {/* 👉 Outlet ko toggle function bhej rahe hain */}
        <Outlet context={{ setOpen }} />
      </main>
    </div>
  );
};

export default AdminLayout;
