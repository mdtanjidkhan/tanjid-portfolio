

"use client";
import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, useTexture } from "@react-three/drei";
import { 
  SiReact, SiJavascript, SiHtml5, SiCss3, 
  SiNodejs, SiExpress, SiMongodb, SiJsonwebtokens, SiNextdotjs 
} from "react-icons/si";
import { MdSecurity } from "react-icons/md";
import * as THREE from "three";
import { FaCss3, FaNodeJs } from "react-icons/fa";

// সোলার সিস্টেম সিন
const CinematicSolarSystem = () => {
  const sunRef = useRef();
  
  const mercuryRef = useRef();
  const venusRef = useRef();
  const earthRef = useRef();
  const earthCloudsRef = useRef();
  const marsRef = useRef();
  const jupiterRef = useRef();
  const saturnRef = useRef();
  const uranusRef = useRef();
  const neptuneRef = useRef();

  const radii = {
    mercury: 1.7,
    venus: 2.4,
    earth: 3.2,
    mars: 4.0,
    jupiter: 5.0,
    saturn: 6.2,
    uranus: 7.3,
    neptune: 8.4,
  };

  const [
    sunMap, mercuryMap, venusMap, earthMap, earthCloudsMap, marsMap, jupiterMap, saturnMap, saturnRingMap, uranusMap, neptuneMap
  ] = useTexture([
    "/textures/sun.jpg",
    "/textures/mercury.png",
    "/textures/venus.jpg",
    "/textures/earth_day.jpg",
    "/textures/earth_clouds.jpg",
    "/textures/mars.jpg",
    "/textures/jupiter.jpg",
    "/textures/saturn.jpg",
    "/textures/saturn_ring.avif",
    "/textures/uranus.jpg",
    "/textures/neptune.jpg",
  ]);

  useFrame(({ clock }) => {
    const elapsedTime = clock.getElapsedTime();

    if (sunRef.current) sunRef.current.rotation.y = elapsedTime * 0.15;

    if (mercuryRef.current) {
      const angle = elapsedTime * 1.5;
      mercuryRef.current.position.x = Math.cos(angle) * radii.mercury;
      mercuryRef.current.position.z = Math.sin(angle) * radii.mercury;
      mercuryRef.current.rotation.y = elapsedTime * 2;
    }
    if (venusRef.current) {
      const angle = elapsedTime * 1.2;
      venusRef.current.position.x = Math.cos(angle) * radii.venus;
      venusRef.current.position.z = Math.sin(angle) * radii.venus;
      venusRef.current.rotation.y = elapsedTime * 1.8;
    }
    if (earthRef.current) {
      const angle = elapsedTime * 1.0;
      const x = Math.cos(angle) * radii.earth;
      const z = Math.sin(angle) * radii.earth;
      earthRef.current.position.x = x;
      earthRef.current.position.z = z;
      earthRef.current.rotation.y = elapsedTime * 2.5;
      if (earthCloudsRef.current) {
        earthCloudsRef.current.position.x = x;
        earthCloudsRef.current.position.z = z;
        earthCloudsRef.current.rotation.y = elapsedTime * 2.8;
      }
    }
    if (marsRef.current) {
      const angle = elapsedTime * 0.8;
      marsRef.current.position.x = Math.cos(angle) * radii.mars;
      marsRef.current.position.z = Math.sin(angle) * radii.mars;
      marsRef.current.rotation.y = elapsedTime * 2;
    }
    if (jupiterRef.current) {
      const angle = elapsedTime * 0.6;
      jupiterRef.current.position.x = Math.cos(angle) * radii.jupiter;
      jupiterRef.current.position.z = Math.sin(angle) * radii.jupiter;
      jupiterRef.current.rotation.y = elapsedTime * 1.5;
    }
    if (saturnRef.current) {
      const angle = elapsedTime * 0.45;
      saturnRef.current.position.x = Math.cos(angle) * radii.saturn;
      saturnRef.current.position.z = Math.sin(angle) * radii.saturn;
      saturnRef.current.rotation.y = elapsedTime * 1.5;
    }
    if (uranusRef.current) {
      const angle = elapsedTime * 0.3;
      uranusRef.current.position.x = Math.cos(angle) * radii.uranus;
      uranusRef.current.position.z = Math.sin(angle) * radii.uranus;
      uranusRef.current.rotation.y = elapsedTime * 1.2;
    }
    if (neptuneRef.current) {
      const angle = elapsedTime * 0.25;
      neptuneRef.current.position.x = Math.cos(angle) * radii.neptune;
      neptuneRef.current.position.z = Math.sin(angle) * radii.neptune;
      neptuneRef.current.rotation.y = elapsedTime * 1.2;
    }
  });

  return (
    <>
      <Stars radius={130} depth={60} count={9000} factor={4} saturation={1} fade speed={1} />
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 0]} intensity={7} color="#ffaa33" castShadow />

      <group position={[0, -0.8, -4]}>
        <mesh ref={sunRef}>
          <sphereGeometry args={[1.3, 64, 64]} />
          <meshBasicMaterial map={sunMap} />
        </mesh>
        
        <mesh scale={[1.15, 1.15, 1.15]}>
          <sphereGeometry args={[1.3, 32, 32]} />
          <meshBasicMaterial color="#ff7700" transparent opacity={0.35} blending={THREE.AdditiveBlending} />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[radii.mercury, radii.mercury + 0.02, 64]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.12} side={THREE.DoubleSide} /></mesh>
        <mesh ref={mercuryRef}><sphereGeometry args={[0.11, 32, 32]} /><meshStandardMaterial map={mercuryMap} roughness={0.9} /></mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[radii.venus, radii.venus + 0.02, 64]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.12} side={THREE.DoubleSide} /></mesh>
        <mesh ref={venusRef}><sphereGeometry args={[0.17, 32, 32]} /><meshStandardMaterial map={venusMap} roughness={0.7} /></mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[radii.earth, radii.earth + 0.02, 64]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.15} side={THREE.DoubleSide} /></mesh>
        <mesh ref={earthRef}><sphereGeometry args={[0.24, 32, 32]} /><meshStandardMaterial map={earthMap} roughness={0.5} /></mesh>
        <mesh ref={earthCloudsRef} scale={[1.02, 1.02, 1.02]}><sphereGeometry args={[0.24, 32, 32]} /><meshStandardMaterial map={earthCloudsMap} transparent opacity={0.4} blending={THREE.AdditiveBlending} /></mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[radii.mars, radii.mars + 0.02, 64]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.12} side={THREE.DoubleSide} /></mesh>
        <mesh ref={marsRef}><sphereGeometry args={[0.15, 32, 32]} /><meshStandardMaterial map={marsMap} roughness={0.8} /></mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[radii.jupiter, radii.jupiter + 0.02, 64]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.12} side={THREE.DoubleSide} /></mesh>
        <mesh ref={jupiterRef}><sphereGeometry args={[0.38, 32, 32]} /><meshStandardMaterial map={jupiterMap} roughness={0.6} /></mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[radii.saturn, radii.saturn + 0.02, 64]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.12} side={THREE.DoubleSide} /></mesh>
        <group ref={saturnRef}>
          <mesh><sphereGeometry args={[0.3, 32, 32]} /><meshStandardMaterial map={saturnMap} roughness={0.6} /></mesh>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <ringGeometry args={[0.42, 0.82, 64]} />
            <meshBasicMaterial map={saturnRingMap} side={THREE.DoubleSide} transparent opacity={0.9} />
          </mesh>
        </group>

        <mesh rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[radii.uranus, radii.uranus + 0.02, 64]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.12} side={THREE.DoubleSide} /></mesh>
        <mesh ref={uranusRef}><sphereGeometry args={[0.22, 32, 32]} /><meshStandardMaterial map={uranusMap} roughness={0.7} /></mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[radii.neptune, radii.neptune + 0.02, 64]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.12} side={THREE.DoubleSide} /></mesh>
        <mesh ref={neptuneRef}><sphereGeometry args={[0.21, 32, 32]} /><meshStandardMaterial map={neptuneMap} roughness={0.7} /></mesh>
      </group>
    </>
  );
};

export default function HeroAnimation() {
  const [isMounted, setIsMounted] = useState(false);
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleTriggerRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newRipple = { id: Date.now(), x, y };
    setRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 1200);
  };

  const techIcons = [
    { icon: <SiReact className="text-cyan-400 text-sm sm:text-lg" />, name: "React.js" },
    { icon: <SiNextdotjs className="text-white text-sm sm:text-lg" />, name: "Next.js" },
    { icon: <SiJavascript className="text-yellow-400 text-sm sm:text-lg" />, name: "JavaScript" },
    { icon: <SiHtml5 className="text-orange-500 text-sm sm:text-lg" />, name: "HTML5" },
    { icon: <FaCss3 className="text-blue-500 text-sm sm:text-lg" />, name: "CSS3" },
    { icon: <FaNodeJs className="text-green-500 text-sm sm:text-lg" />, name: "Node.js" },
    { icon: <SiExpress className="text-gray-300 text-sm sm:text-lg" />, name: "Express.js" },
    { icon: <SiMongodb className="text-emerald-500 text-sm sm:text-lg" />, name: "MongoDB" },
    { icon: <SiJsonwebtokens className="text-purple-400 text-lg" />, name: "JWT" },
    { icon: <MdSecurity className="text-indigo-400 text-sm sm:text-lg" />, name: "Better Auth" },
  ];

  // সার্ভার এবং ক্লায়েন্টের মিসম্যাচ এড়াতে মাউন্ট হওয়ার আগে অ্যানিমেশন রেন্ডার করা থেকে বিরত থাকা
  if (!isMounted) {
    return null;
  }

  return (
    <div 
      className="absolute inset-0 w-full h-full overflow-hidden -z-10 pointer-events-auto"
      onClick={handleTriggerRipple}
    >
      <Canvas camera={{ position: [0, 1.5, 9.5], fov: 55 }} className="w-full h-full pointer-events-none">
        <CinematicSolarSystem />
      </Canvas>

      {/* ইলেক্ট্রোম্যাগনেটিক রিপল ওভারলে */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute pointer-events-none rounded-full border border-cyan-400/80 bg-cyan-500/20 animate-ping"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: "120px",
            height: "120px",
            transform: "translate(-50%, -50%)",
            animationDuration: "1s",
          }}
        />
      ))}

      {/* টেকনোলজি অরবিট */}
      <div className="absolute left-[50%] lg:left-auto lg:right-[15%] top-[38%] lg:top-[50%] -translate-x-1/2 lg:translate-x-0 -translate-y-1/2 w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[420px] lg:h-[420px] pointer-events-none">
        <div className="relative w-full h-full animate-[spin_25s_linear_infinite]">
          {techIcons.map((tech, index) => {
            const angle = (index / techIcons.length) * 2 * Math.PI;
            const radius = 135; 
            const offset = 140; 
            const x = Math.cos(angle) * radius + offset;
            const y = Math.sin(angle) * radius + offset;

            return (
              <div
                key={index}
                className="absolute pointer-events-auto flex items-center justify-center p-2 sm:p-2.5 bg-slate-900/80 backdrop-blur-md rounded-[6px] border border-white/15 shadow-[0_0_20px_rgba(59,130,246,0.4)] animate-[spin_25s_linear_infinite_reverse] cursor-pointer"
                style={{
                  left: `${x.toFixed(2)}px`,
                  top: `${y.toFixed(2)}px`,
                  transform: 'translate(-50%, -50%)',
                }}
                title={tech.name}
              >
                {tech.icon}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}



