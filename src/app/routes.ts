import { createBrowserRouter } from "react-router";
import RootLayout from "./pages/RootLayout";
import PrototypePage from "./pages/PrototypePage";
import CategoryPage from "./pages/CategoryPage";
import ArticlePage from "./pages/ArticlePage";

export const router = createBrowserRouter(
  [
    {
      Component: RootLayout,
      children: [
        { path: "/", Component: PrototypePage },
        { path: "/category/:slug", Component: CategoryPage },
        { path: "/article/:slug", Component: ArticlePage },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL }
);
