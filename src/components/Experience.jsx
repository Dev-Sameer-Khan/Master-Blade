import React from "react";
import { Model } from "./Model";
import { Environment, MeshReflectorMaterial } from "@react-three/drei";
import { useState } from "react";
import { useEffect } from "react";

const Experience = () => {

  const [lightPos, setLightPos] = useState([0, 0, 0]);
    // Use React state and effect to update light position based on mouse
    useEffect(() => {
      const handleMouseMove = (e) => {
        // calculate normalized mouse positions (-1 to 1)
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = -(e.clientY / window.innerHeight) * 2 + 1;
        // map to scene space, eg: [-2, 2] horizontally, [0,2] vertically
        setLightPos([x  *2, y *2, 0]);
      };
      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);


  return (
    <>
      <Environment background resolution={1080}>
        <color attach="background" args={["#000"]} />
        <mesh position={[0, 0, -5]}>
          <planeGeometry args={[4, 4]} />
          <meshBasicMaterial color={"red"} toneMapped={false} />
        </mesh>
        <mesh position={[0, 4.5, -5]}>
          <planeGeometry args={[4, 4]} />
          <meshBasicMaterial color={"red"} toneMapped={false} />
        </mesh>
      </Environment>
      <pointLight position={lightPos} intensity={1}/>
      <ambientLight intensity={0.2} />
      <Model
        scale={0.025}
        position-z={-1}
        position-y={-2.8}
        rotation-y={-0.5}
        rotation-x={0.1}
      />
      <mesh position-y={-2.8} rotation-x={-Math.PI / 2 + 0.01}>
        <planeGeometry args={[50, 50]} />
        <MeshReflectorMaterial
          // blur={[300, 100]}
          resolution={2048}
          // mixBlur={1}
          mixStrength={100}
          roughness={0}
          color="#111"
          metalness={1}
          side={2}
        />
      </mesh>
    </>
  );
};

export default Experience;
