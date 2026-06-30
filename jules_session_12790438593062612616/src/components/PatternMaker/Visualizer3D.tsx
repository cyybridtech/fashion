import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { Physics, usePlane, useBox } from '@react-three/cannon';
import { MeasurementData, PatternPiece } from './templates';
import { gradePattern } from './grading';

interface VisualizerProps {
  measurements: MeasurementData;
  garmentType: 'tshirt' | 'skirt';
  showPatternOnly?: boolean;
}

const Mannequin: React.FC<{ measurements: MeasurementData }> = ({ measurements }) => {
  const height = measurements.height / 10;
  const bustWidth = (measurements.bust / 2) / 10;
  const waistWidth = (measurements.waist / 2) / 10;
  const hipsWidth = (measurements.hips / 2) / 10;
  const shoulderWidth = measurements.shoulderWidth / 10;

  return (
    <group position={[0, -height / 2, 0]}>
      {/* Torso - Chest to Waist */}
      <mesh position={[0, height * 0.7, 0]} castShadow>
        <cylinderGeometry args={[shoulderWidth / 2.2, waistWidth / 2.8, height * 0.3, 32]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.3} metalness={0.1} />
      </mesh>
      {/* Torso - Waist to Hips */}
      <mesh position={[0, height * 0.45, 0]} castShadow>
        <cylinderGeometry args={[waistWidth / 2.8, hipsWidth / 2.3, height * 0.25, 32]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Legs */}
      <mesh position={[-hipsWidth / 6, height * 0.2, 0]} castShadow>
        <cylinderGeometry args={[hipsWidth / 7, hipsWidth / 10, height * 0.4, 16]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      <mesh position={[hipsWidth / 6, height * 0.2, 0]} castShadow>
        <cylinderGeometry args={[hipsWidth / 7, hipsWidth / 10, height * 0.4, 16]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>

      {/* Arms */}
      <mesh position={[-(shoulderWidth / 2 + 0.8), height * 0.65, 0]} rotation={[0, 0, 0.1]} castShadow>
        <cylinderGeometry args={[0.7, 0.5, height * 0.35, 16]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      <mesh position={[(shoulderWidth / 2 + 0.8), height * 0.65, 0]} rotation={[0, 0, -0.1]} castShadow>
        <cylinderGeometry args={[0.7, 0.5, height * 0.35, 16]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>

      {/* Head */}
      <mesh position={[0, height * 0.9, 0]} castShadow>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      {/* Neck */}
      <mesh position={[0, height * 0.83, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.6, 1.2, 16]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
    </group>
  );
};

const ClothPiece: React.FC<{ piece: PatternPiece }> = ({ piece }) => {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(piece.points[0][0] / 5, piece.points[0][1] / 5);
    piece.points.slice(1).forEach(([x, y]) => s.lineTo(x / 5, y / 5));
    s.lineTo(piece.points[0][0] / 5, piece.points[0][1] / 5);
    return s;
  }, [piece.points]);

  return (
    <group position={piece.position.map(v => v / 10) as [number, number, number]} rotation={piece.rotation}>
      <mesh castShadow receiveShadow>
        <shapeGeometry args={[shape]} />
        <meshStandardMaterial
          color="#818cf8"
          side={THREE.DoubleSide}
          roughness={0.7}
          metalness={0.05}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
};

const Visualizer3D: React.FC<VisualizerProps> = ({ measurements, garmentType, showPatternOnly }) => {
  const pattern = useMemo(() => gradePattern(garmentType, measurements), [garmentType, measurements]);

  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas shadows gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 70]} fov={35} />
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          minDistance={40}
          maxDistance={150}
          maxPolarAngle={Math.PI / 2}
        />

        <ambientLight intensity={0.8} />
        <spotLight position={[30, 40, 30]} angle={0.2} penumbra={1} intensity={2} castShadow />
        <directionalLight position={[-30, 20, -30]} intensity={0.6} />

        <Physics gravity={[0, -9.8, 0]}>
          {!showPatternOnly && <Mannequin measurements={measurements} />}

          <group position={[0, 0, 0]}>
            {pattern.pieces.map((piece) => (
              <ClothPiece key={piece.id} piece={piece} />
            ))}
          </group>

          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -25, 0]} receiveShadow>
            <planeGeometry args={[300, 300]} />
            <shadowMaterial opacity={0.2} />
          </mesh>
        </Physics>

        <Environment preset="apartment" />
        <ContactShadows position={[0, -25, 0]} opacity={0.4} scale={80} blur={3} far={20} />
      </Canvas>

      <div className="absolute bottom-6 left-6 pointer-events-none">
        <div className="bg-slate-950/40 backdrop-blur-md border border-white/5 p-3 rounded-xl">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Scale Reference</p>
          <div className="h-1 w-20 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full w-1/2 bg-indigo-500" />
          </div>
          <p className="text-[8px] text-slate-500 mt-1 font-mono">1 UNIT = 10 CM</p>
        </div>
      </div>
    </div>
  );
};

export default Visualizer3D;
