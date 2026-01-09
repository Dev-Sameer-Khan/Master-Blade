import { OrbitControls, Stats } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import React from "react";
import Experience from "./components/Experience";
import { useEffect } from "react";
import { useRef } from "react";
import UI from "./components/UI";

const CameraController = () => {
  const mousePosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse position (-1 to 1)
      mousePosition.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mousePosition.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(({ camera }) => {
    // Camera position ko smoothly update karo
    const targetX = mousePosition.current.x * 0.3;
    const targetY = mousePosition.current.y * 0.3;

    camera.position.x += (targetX - camera.position.x) * 0.1;
    camera.position.y += (targetY - camera.position.y) * 0.1;

    // Camera ko center ki taraf point karo
    camera.lookAt(0, 0, 0);
  });

  return null;
};

const App = () => {

const isMobile = window.innerWidth <= 768;

  return (
    <>
      {!isMobile && <UI />}
      <div style={{ position: "absolute", top: 0, left: 0 }}>
        <Canvas shadows camera={{ position: [0, 1, 5] }}>
          {/* <Stats/> */}
          <CameraController />
          {/* <OrbitControls enableDamping/> */}
          <Experience />
        </Canvas>
      </div>
    </>
  );
};

export default App;
