import { Routes, Route } from "react-router-dom";
import { DashboardLayout } from "./admin/components/DashboardLayout";
import DashboardHome from "./admin/pages/DashboardHome";
import ProductsPage from "./admin/pages/ProductsPage";
import AddProductPage from "./admin/pages/AddProductPage";
import CategoryManagementPage from "./admin/pages/CategoryManagementPage";
import OrdersPage from "./admin/pages/OrdersPage";
import CustomersPage from "./admin/pages/CustomersPage";
import ReviewsPage from "./admin/pages/ReviewsPage";
import ReportsPage from "./admin/pages/ReportsPage";
import ProfilePage from "./admin/pages/ProfilePage";
import SettingsPage from "./admin/pages/SettingsPage";
import NotFound from "./admin/pages/NotFound";

export default function AdminDashboard() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/add" element={<AddProductPage />} />
        <Route path="categories" element={<CategoryManagementPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="customers" element={<CustomersPage />} />
        <Route path="reviews" element={<ReviewsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
