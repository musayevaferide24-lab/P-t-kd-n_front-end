import { Route, Routes } from "react-router";
import Products from "./pages/products/Products";
import Benefits from "./pages/benefits/Benefits";
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";
import NotFound from "./pages/NotFound";
import Layout from "./layout/Layout";
import Home from "./pages/home/Home";
import ProductsDetail from "./pages/products/ProductsDetail";
import AdminProducts from "./admin/pages/AdminProducts";
import AdminBenefits from "./admin/pages/AdminBenefits";
import AdminAbout from "./admin/pages/AdminAbout";
import AdminContact from "./admin/pages/AdminContact";
import AdminHome from "./admin/pages/AdminHome";
import DashboardLayout from "./layout/DashboardLayout";
import Register from "./form/Register";
import AdminLogin from "./admin/pages/AdminLogin";
import AdminUsers from "./admin/pages/AdminUsers";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminProtectedRoute from "./components/AdminProtectedRoute";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        <Route element={<ProtectedRoute />}>
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductsDetail />} />
          <Route path="benefits" element={<Benefits />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Route>

      <Route path="/register" element={<Register />} />

      <Route path="/admin/login" element={<AdminLogin />} />

      <Route element={<AdminProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<AdminUsers />} />
          <Route path="admin/home" element={<AdminHome />} />
          <Route path="admin/products" element={<AdminProducts />} />
          <Route path="admin/benefits" element={<AdminBenefits />} />
          <Route path="admin/about" element={<AdminAbout />} />
          <Route path="admin/contact" element={<AdminContact />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
