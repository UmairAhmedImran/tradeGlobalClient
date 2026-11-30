import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import { About, Contact, Markets, NotFound, Products, Services } from "./pages/Pages";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "services", Component: Services },
      { path: "products", Component: Products },
      { path: "markets", Component: Markets },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
