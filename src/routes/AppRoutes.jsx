import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import PageLoader from "../Pages/PageLoader";
import MainPage from "../Pages/MainPage";
import OrderSuccess from "../Pages/OrderSuccess";

const CartPage = lazy(() => import("../Pages/CartPage"));
const CategoryLayout = lazy(() => import("../Pages/CategoryLayout"));
const CheckoutPage = lazy(() => import("../Pages/CheckoutPage"));
const NotFound = lazy(() => import("../Pages/NotFound"));

const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-success" element={<OrderSuccess />}/>
        <Route
          path="/category/:categoryName"
          element={<CategoryLayout />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;