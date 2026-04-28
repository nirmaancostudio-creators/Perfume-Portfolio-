import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Cursor from "../components/Cursor/Cursor";
import Loader from "../components/Loader/Loader";
import Nav from "../components/Nav/Nav";
import ScrollProgress from "../components/ScrollProgress/ScrollProgress";
import SceneCut from "../components/SceneCut/SceneCut";
import Footer from "../components/Footer/Footer";
import { initSmoothScroll, destroySmoothScroll } from "../lib/smoothScroll";

export default function SiteShell() {
  const [_loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    initSmoothScroll();
    return () => destroySmoothScroll();
  }, []);

  return (
    <>
      <Loader onDone={() => setLoaderDone(true)} />
      <Cursor />
      <Nav />
      <ScrollProgress />
      <SceneCut />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

