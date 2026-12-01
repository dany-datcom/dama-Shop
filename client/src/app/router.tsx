
import { createBrowserRouter } from "react-router-dom";
import StoreLayout from "./StoreLayout";

import HomePage from "@/pages/HomePage/HomePage";
import CatalogPage from "@/pages/CatalogPage/CatalogPage";
import ProductDetailPage from "@/pages/ProductDetailPage/ProductDetailPage";
import ContactPage from "@/pages/ContactPage/ContactPage";
import AboutPage from "@/pages/AboutPage/AboutPage";
import NotFoundPage from "@/pages/NotFoundPage/NotFoundPage";

const router = createBrowserRouter([
  {
    element: <StoreLayout />,
    children: [
        {
            path: "/",
            element: <HomePage />,
        },
  
        {
            path: "/catalog",
            element: <CatalogPage />,
        },
        {
            path: "/products/:id",
            element: <ProductDetailPage />,
        },
        {
            path: "/contact",
            element: <ContactPage />,
        },
        {
            path: "/about",
            element: <AboutPage />,
        },
        {
            path: "*",
            element: <NotFoundPage />,
        },
    ],
    },
]);

export default router;
