// import "./App.css";
// import FooterWhoweare from "./Components/FooterWhoweare";
// import Header from "./Components/Header";
// import ReadyWear from "./Pages/ReadyWear";
// import HeaderSlide from "./Components/HeaderSlide";
// import Hero from "./Components/Hero";
// import Footer from "./Pages/Footer";
// import SideNavbar from "./Pages/SideNavbar";
// import Lookcollection from "./Pages/LookCollection";
// import Collection from "./Pages/Collection";
// import Essential from "./Pages/Essential";
// import { useState } from "react";
// import ProductState from "./Context/ProductState";
// import { Routes, Route } from "react-router-dom";
// import Newslatter from "./Pages/Newslatter";
// import Stitched from './Pages/Stitched'
// import { useEffect } from "react";
// import AddtoCart from "./Pages/AddtoCart";
// import CheckOut from "./Pages/CheckOut"
// import PaymentProduct from "./Pages/PaymetProduct";
// import ViewProducts from "./Pages/ViewProducts";
// function App() {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   useEffect(() => {
//      if(isSidebarOpen){
//       document.body.style.overflow = "hidden"
//      } else {
//       document.body.style.overflow = "auto";
//      }

//      return () => {
//     document.body.style.overflow = "auto";
//   };

//   }, [isSidebarOpen])

//   // Toggle function
//   const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

//   return (

//     <>
//       {/* Pass toggleSidebar to HeaderSlide */}
//       <HeaderSlide />
//       {/* <Hero toggleSidebar={toggleSidebar} /> */}
//       {/* Pass isSidebarOpen and toggleSidebar to Sidebar */}
//       <Header toggleSidebar={toggleSidebar} />
//       <SideNavbar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

//       <Routes>
//         <Route
//           path="/"
//           element={
//             <>
//               <Hero toggleSidebar={toggleSidebar} />

//               <h1 className="mt-20 mb-10 text-4xl font-normal tracking-wider text-center">
//                 OWN YOUR NEW LOOK
//               </h1>
//               <Lookcollection />

//               <h1 className="mt-20 mb-10 text-4xl font-normal tracking-wider text-center">
//                 Ready To Wear
//               </h1>
//               <ReadyWear />

//               <h1 className="mt-20 mb-10 text-4xl font-normal tracking-wider text-center">
//                 Chantelle Collection
//               </h1>
//               <Collection />

//               <h1 className="mt-20 mb-10 text-4xl font-normal tracking-wider text-center">
//                 ESSENTIALS
//               </h1>
//               <Essential />

//               <Newslatter />
//             </>
//           }
//         />
//         <Route path="/who" element={<FooterWhoweare />} />
//         <Route path="/Product/:section/:type/:title" element={<Stitched />}/>
//         <Route path="/AddCart" element={<AddtoCart />} />
//         <Route path="/CheckOut" element={<CheckOut />} />
//         <Route path="/PaymentItem" element={<PaymentProduct />} />
//         <Route path="/ViewProduct" element={<ViewProducts />} />
//       </Routes>

//       <Footer />
//     </>
//   );
// }

// export default App;

import "./App.css";
import FooterWhoweare from "./Components/FooterWhoweare";
import Header from "./Components/Header";
import ReadyWear from "./Pages/ReadyWear";
import HeaderSlide from "./Components/HeaderSlide";
import Hero from "./Components/Hero";
import Footer from "./Pages/Footer";
import SideNavbar from "./Pages/SideNavbar";
import Lookcollection from "./Pages/LookCollection";
import Collection from "./Pages/Collection";
import Essential from "./Pages/Essential";
import { useState, useEffect } from "react";
import { Routes, Route, Outlet} from "react-router-dom";
import Newslatter from "./Pages/Newslatter";
import Stitched from "./Pages/Stitched";
import AddtoCart from "./Pages/AddtoCart";
import CheckOut from "./Pages/CheckOut";
import PaymentProduct from "./Pages/PaymetProduct";
import ViewProducts from "./Pages/ViewProducts";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import AdminRoute from "./Route/AdminRoute";
import AdminLayout from "./Admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import AddProduct from "./admin/AddProduct";
import UpdateProduct from "./admin/UpdateProduct";

// 🔥 Layout with Header + Footer
const MainLayout = ({ toggleSidebar, isSidebarOpen }) => {





  return (
    <>
      <HeaderSlide />
      <Header toggleSidebar={toggleSidebar} />
      <SideNavbar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <Outlet /> {/* Yahan pages render honge */}
      <Footer />
    </>
  );
};

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [isSidebarOpen]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <Routes>
      {/* 🔥 LOGIN — No Header, No Footer */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* 🔥 All website pages with Header + Footer */}
      <Route
        element={
          <MainLayout
            toggleSidebar={toggleSidebar}
            isSidebarOpen={isSidebarOpen}
          />
        }
      >
        <Route
          path="/"
          element={
            <>
              <Hero toggleSidebar={toggleSidebar} />

              <h1 className="mt-20 mb-10 text-4xl text-center">
                OWN YOUR NEW LOOK
              </h1>
              <Lookcollection />

              <h1 className="mt-20 mb-10 text-4xl text-center">
                Ready To Wear
              </h1>
              <ReadyWear />

              <h1 className="mt-20 mb-10 text-4xl text-center">
                Chantelle Collection
              </h1>
              <Collection />

              <h1 className="mt-20 mb-10 text-4xl text-center">ESSENTIALS</h1>
              <Essential />

              <Newslatter />
            </>
          }
        />

        <Route path="/who" element={<FooterWhoweare />} />
        <Route path="/Product/:section/:type/:title" element={<Stitched />} />
        <Route path="/AddCart" element={<AddtoCart />} />
        <Route path="/CheckOut" element={<CheckOut />} />
        <Route path="/PaymentItem" element={<PaymentProduct />} />
        <Route path="/ViewProduct" element={<ViewProducts />} />
      </Route>

      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="add-product" element={<AddProduct />} />
        <Route path="edit/:section/:link/:id" element={<UpdateProduct />} />
      </Route>
    </Routes>
  );
}

export default App;
