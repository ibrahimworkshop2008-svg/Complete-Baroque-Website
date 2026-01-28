import { useOutletContext } from "react-router-dom";
import ShowProduct from "./ShowProduct";

const Dashboard = () => {
  const { setOpen } = useOutletContext();

  return (
    <div>
      <h1 className="flex items-center gap-3 mb-6 text-2xl font-bold">
        {/* Mobile Menu Button */}
        <i
          onClick={() => setOpen(true)}
          className="block cursor-pointer fa-solid fa-bars lg:hidden"
        ></i>
        Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="p-4 bg-white rounded shadow">
          Total Products
        </div>
      </div>

      <ShowProduct />
    </div>
  );
};

export default Dashboard;
