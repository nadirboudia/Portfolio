import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import CanvasLoader from "../Loader";

const Computers = ({isMobile}) => {
  const computer = useGLTF("/desktop_pc/scene.gltf");

  return (
    <mesh  >
      <hemisphereLight intensity={0.2} groundColor="black" />
      <pointLight intensity={4} />
      <directionalLight position={[2, 5,4 ]} intensity={2} />
      <spotLight position={[-20 , 50 , 10]}
      angle={0.12}
      penumbra={1}
      intensity={1}
      />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.65 : 0.70}
        position={isMobile ? [0 , -3 , -2.2]:[0, -3.1 , -1.5]}
        rotation={[-0.01, -0.2, -0.1]} // your original rotation
      />
    </mesh>
  );
};


const ComputersCanvas = () => {
  const [isMobile , setIsmobile] = useState(false)
 
  useEffect(()=>{
    
     const MediaQuery = window.matchMedia("(max-width : 500px)");
    setIsmobile(MediaQuery.matches)

    const HandleMediaQueryChange = (event) =>{
      setIsmobile(event.matches)
    }

      MediaQuery.addEventListener("change" , HandleMediaQueryChange)

      return () =>{
        MediaQuery.removeEventListener("change" , HandleMediaQueryChange)
      }
  },[])


  return (
    <Canvas
      frameloop="demand"
      shadows
      camera={{ position: [20, 3, 5], fov: 25 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Computers  isMobile={isMobile}/>
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
