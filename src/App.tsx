import { BrowserRouter, Route, Routes } from "react-router-dom";
import SiteShell from "./layouts/SiteShell";
import Home from "./pages/Home/Home";
import Collection from "./pages/Collection/Collection";
import Stories from "./pages/Stories/Stories";
import Ritual from "./pages/Ritual/Ritual";
import Reviews from "./pages/Reviews/Reviews";
import Product from "./pages/Product/Product";
import Contact from "./pages/Contact/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteShell />}>
          <Route index element={<Home />} />
          <Route path="collection" element={<Collection />} />
          <Route path="stories" element={<Stories />} />
          <Route path="ritual" element={<Ritual />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="product/:slug" element={<Product />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
