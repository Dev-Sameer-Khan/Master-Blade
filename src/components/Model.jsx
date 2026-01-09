import React, { useRef } from "react";
import { useGLTF } from "@react-three/drei";

export function Model(props) {
  const { nodes, materials } = useGLTF("/ninja.glb");
  return (
    <group {...props} dispose={null}>
      <group scale={0.01}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Body_mat_0_0.geometry}
          material={materials.mat_0}
          position={[-137.071, 9836.268, 0]}
          rotation={[0.227, -0.011, -0.046]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Helmet_mat_1_0.geometry}
          material={materials.mat_1}
          position={[-409.005, 12831.819, 0]}
          rotation={[0, 0, 0.057]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Kunai_mat_2_0.geometry}
          material={materials.mat_2}
          position={[2800.283, 13600.83, 5527.271]}
          rotation={[0.978, 1.031, 2.397]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.RHand_mat_0_0.geometry}
          material={materials.mat_0}
          position={[-2994.982, 9459.857, 1533.382]}
          rotation={[-0.645, 0.155, -3.111]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.LHand_mat_0_0.geometry}
          material={materials.mat_0}
          position={[2748.163, 14231.807, 4825.938]}
          rotation={[0.382, 0.92, -1.908]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cloth_mat_0_0.geometry}
          material={materials.mat_0}
          position={[-137.071, 9836.268, 0]}
          rotation={[0.227, -0.011, -0.046]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Ninjato_2_mat_2002_0.geometry}
          material={materials["mat_2.002"]}
          position={[1252.175, 16221.88, -1647.992]}
          rotation={[Math.PI / 2, -0.573, -Math.PI]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Ninjato_1_mat_2001_0.geometry}
          material={materials["mat_2.001"]}
          position={[-1750.338, 15815.294, -1790.709]}
          rotation={[Math.PI / 2, 0.648, Math.PI]}
          scale={[-100, 100, 100]}
        />
      </group>
    </group>
  );
}

useGLTF.preload("/ninja.glb");
