import React, { useRef } from "react";
import { Model } from "./Model";
import { Environment, MeshReflectorMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const Experience = () => {

  const lightRef = useRef();

  useFrame((state) => {
    // Check if lightRef.current exists
    if (lightRef.current) {
      // 1. Get mouse coordinates (-1 to +1 range)
      const { x, y } = state.mouse;

      // 2. Smoothly interpolate (Lerp) the position
      // We target x*10 and y*10 to move it further in 3D space
      lightRef.current.position.x = THREE.MathUtils.lerp(
        lightRef.current.position.x,
        x * 2,
        0.1
      );
      lightRef.current.position.y = THREE.MathUtils.lerp(
        lightRef.current.position.y,
        y * 2,
        0.1
      );
    }
  });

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
      <pointLight ref={lightRef} intensity={1} />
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
