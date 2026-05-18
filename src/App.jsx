import { useEffect, useRef } from "react";
import * as THREE from "three";
import CLOUDS from "vanta/dist/vanta.clouds.min";
import Celebration from "./cmp/Celebration";
import Intro from "./cmp/Intro";
import Footer from "./cmp/Footer";
import Venue from "./cmp/Venue";

export default function App() {
  const vantaRef = useRef(null);

  useEffect(() => {
    const effect = CLOUDS.default({
      el: vantaRef.current,
      THREE: THREE,
    });

    return () => {
      if (effect) effect.destroy();
    };
  }, []);

  return (
    <div className="min-h-[500px] bg-[radial-gradient(circle_at_center,#FFF8F0_0%,#F7E7CE_60%,#EED9B7_100%)] ">
         <section className="Sitemain max-w-[600px] mx-auto relative min-h-screen overflow-hidden">

{/* Vanta Background */}
<div
  ref={vantaRef}
  className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-screen z-0"
/>

{/* Content */}
<div className="relative z-10">
  <Intro />

  <Venue />

  <Celebration />


  <Footer />
</div>

</section>
      </div>
    
  );
}