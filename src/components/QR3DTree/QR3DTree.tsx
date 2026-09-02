import { useRef, useState, useEffect, useCallback, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import "./QR3DTree.css";

// ============================================================
// TIPOS E INTERFACES
// ============================================================
interface LeafConfig {
  color: string;
  emissive: string;
  weight: number;
}

interface TrunkConfig {
  color: string;
  emissive: string;
}

interface TreeConfig {
  name: string;
  trunk: TrunkConfig;
  leaves: LeafConfig[];
  ground: string;
  ambient: string;
  background: string;
}

type TreeType = "sakura" | "araguaney" | "forest" | "autumn";

interface QR3DTreeProps {
  size?: number;
  treeType?: TreeType;
  particleCount?: number;
  qrImageSrc?: string;
  className?: string;
}

interface TreePositions {
  positions: Float32Array;
  colors: Float32Array;
  sizes: Float32Array;
}

interface TreeParticlesProps {
  particlePositions: Float32Array;
  qrPositions: Float32Array;
  treeColors: Float32Array;
  is3D: boolean;
}

interface Scene3DProps {
  qrPositions: Float32Array;
  particlePositions: Float32Array;
  treeColors: Float32Array;
  is3D: boolean;
  ambient: string;
  onCreated?: () => void;
}

// ============================================================
// CONFIGURACION DE COLORES POR TIPO DE ARBOL
// ============================================================
const TREE_CONFIGS: Record<TreeType, TreeConfig> = {
  sakura: {
    name: "Sakura",
    trunk: { color: "#5c3317", emissive: "#2a1508" },
    leaves: [
      { color: "#ffb7c5", emissive: "#ff69b4", weight: 0.5 },
      { color: "#ffc0cb", emissive: "#ff1493", weight: 0.3 },
      { color: "#ffffff", emissive: "#ffe4e1", weight: 0.2 },
    ],
    ground: "#3d2b1f",
    ambient: "#ffeef8",
    background: "radial-gradient(ellipse at center, #fdf2f8 0%, #fce7f3 40%, #fbcfe8 100%)",
  },
  araguaney: {
    name: "Araguaney",
    trunk: { color: "#4a2c0a", emissive: "#1a0f03" },
    leaves: [
      { color: "#ffd700", emissive: "#ff8c00", weight: 0.5 },
      { color: "#ffa500", emissive: "#ff6600", weight: 0.3 },
      { color: "#90ee90", emissive: "#228b22", weight: 0.2 },
    ],
    ground: "#2d1f0a",
    ambient: "#fffde0",
    background: "radial-gradient(ellipse at center, #fefce8 0%, #fef9c3 40%, #fde68a 100%)",
  },
  forest: {
    name: "Forest",
    trunk: { color: "#3e2723", emissive: "#1b0f0a" },
    leaves: [
      { color: "#228b22", emissive: "#006400", weight: 0.4 },
      { color: "#32cd32", emissive: "#228b22", weight: 0.3 },
      { color: "#90ee90", emissive: "#3cb371", weight: 0.3 },
    ],
    ground: "#1a1a0a",
    ambient: "#f0fff0",
    background: "radial-gradient(ellipse at center, #f0fdf4 0%, #dcfce7 40%, #bbf7d0 100%)",
  },
  autumn: {
    name: "Autumn",
    trunk: { color: "#5c3317", emissive: "#2a1508" },
    leaves: [
      { color: "#ff4500", emissive: "#cc3700", weight: 0.4 },
      { color: "#ff8c00", emissive: "#cc7000", weight: 0.3 },
      { color: "#ffd700", emissive: "#ccac00", weight: 0.3 },
    ],
    ground: "#2a1a0a",
    ambient: "#fff5e0",
    background: "radial-gradient(ellipse at center, #fff7ed 0%, #ffedd5 40%, #fed7aa 100%)",
  },
};

// ============================================================
// FUNCIONES DE GEOMETRIA DEL ARBOL
// ============================================================
function generateTreePositions(count: number, config: TreeConfig): TreePositions {
  const positions: number[] = [];
  const colors: number[] = [];
  const sizes: number[] = [];

  const trunkRatio = 0.25;
  const trunkCount = Math.floor(count * trunkRatio);
  const leafCount = count - trunkCount;

  // Generar tronco (cilindro vertical)
  for (let i = 0; i < trunkCount; i++) {
    const t = i / trunkCount;
    const height = t * 3.0 - 0.5;
    const radius = 0.15 * (1 - t * 0.3);
    const angle = Math.random() * Math.PI * 2;
    const r = Math.random() * radius;

    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    const y = height;

    positions.push(x, y, z);

    const c = new THREE.Color(config.trunk.color);
    colors.push(c.r, c.g, c.b);
    sizes.push(0.03 + Math.random() * 0.02);
  }

  // Generar copa (esfera irregular)
  const leafCenter = new THREE.Vector3(0, 2.5, 0);
  for (let i = 0; i < leafCount; i++) {
    const phi = Math.acos(2 * Math.random() - 1);
    const theta = Math.random() * Math.PI * 2;
    const r = 0.8 + Math.random() * 1.2;
    const distortion = 0.7 + Math.random() * 0.6;

    const x = leafCenter.x + r * Math.sin(phi) * Math.cos(theta) * distortion;
    const y = leafCenter.y + r * Math.cos(phi) * 0.7;
    const z = leafCenter.z + r * Math.sin(phi) * Math.sin(theta) * distortion;

    // Elegir color de hoja segun peso
    const rand = Math.random();
    let cumWeight = 0;
    let leafColor = config.leaves[0].color;
    for (const lf of config.leaves) {
      cumWeight += lf.weight;
      if (rand <= cumWeight) {
        leafColor = lf.color;
        break;
      }
    }

    positions.push(x, y, z);
    const c = new THREE.Color(leafColor);
    colors.push(c.r, c.g, c.b);
    sizes.push(0.04 + Math.random() * 0.04);
  }

  return { 
    positions: new Float32Array(positions), 
    colors: new Float32Array(colors), 
    sizes: new Float32Array(sizes) 
  };
}

// ============================================================
// COMPONENTE DE PARTICULAS 3D
// ============================================================
function TreeParticles({ particlePositions, qrPositions, treeColors, is3D }: TreeParticlesProps) {
  const meshRef = useRef<THREE.Points>(null);
  const progress = useRef(0);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(qrPositions), 3));
    geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(qrPositions.length).fill(0), 3));
    return geo;
  }, [qrPositions]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    const target = is3D ? 1 : 0;
    const speed = 2.5;

    if (Math.abs(progress.current - target) > 0.001) {
      progress.current += (target - progress.current) * speed * delta;

      const posAttr = geometry.attributes.position;
      const colAttr = geometry.attributes.color;
      const posArr = posAttr.array as Float32Array;
      const colArr = colAttr.array as Float32Array;
      const count = posArr.length / 3;
      const t = progress.current;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;

        // Interpolar posicion
        posArr[i3] = qrPositions[i3] + (particlePositions[i3] - qrPositions[i3]) * t;
        posArr[i3 + 1] = qrPositions[i3 + 1] + (particlePositions[i3 + 1] - qrPositions[i3 + 1]) * t;
        posArr[i3 + 2] = qrPositions[i3 + 2] + (particlePositions[i3 + 2] - qrPositions[i3 + 2]) * t;

        // Interpolar color: negro (QR) -> treeColors pre-computados
        colArr[i3] = treeColors[i3] * t;
        colArr[i3 + 1] = treeColors[i3 + 1] * t;
        colArr[i3 + 2] = treeColors[i3 + 2] * t;
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.95}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ============================================================
// COMPONENTE 3D (Canvas)
// ============================================================
function Scene3D({ qrPositions, particlePositions, treeColors, is3D, ambient, onCreated }: Scene3DProps) {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 2, 5);
    camera.lookAt(0, 1.5, 0);
    if (onCreated) onCreated();
  }, [camera, onCreated]);

  return (
    <>
      <ambientLight intensity={0.6} color={ambient} />
      <pointLight position={[5, 5, 5]} intensity={0.7} color="#ffffff" />
      <pointLight position={[-3, 3, -3]} intensity={0.3} color={ambient} />
      <TreeParticles
        qrPositions={qrPositions}
        particlePositions={particlePositions}
        treeColors={treeColors}
        is3D={is3D}
      />
    </>
  );
}

// ============================================================
// COMPONENTE PRINCIPAL QR3DTree
// ============================================================
export function QR3DTree({
  size = 300,
  treeType = "sakura",
  particleCount = 4000,
  qrImageSrc,
  className = "",
}: QR3DTreeProps) {
  const [is3D, setIs3D] = useState(false);
  const [qrPositions, setQrPositions] = useState<Float32Array | null>(null);
  const [particlePositions, setParticlePositions] = useState<Float32Array | null>(null);
  const [treeColors, setTreeColors] = useState<Float32Array | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const config = TREE_CONFIGS[treeType] || TREE_CONFIGS.sakura;

  // Generar posiciones del QR a partir de la imagen
  const generateQRPositions = useCallback(
    (imgElement: HTMLImageElement) => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      const qrSize = 100;
      canvas.width = qrSize;
      canvas.height = qrSize;

      ctx?.drawImage(imgElement, 0, 0, qrSize, qrSize);
      const imageData = ctx?.getImageData(0, 0, qrSize, qrSize);
      const pixels = imageData?.data;

      const positions: number[] = [];
      const step = Math.max(1, Math.floor(qrSize / Math.sqrt(particleCount / 2)));

      if (pixels) {
        for (let y = 0; y < qrSize; y += step) {
          for (let x = 0; x < qrSize; x += step) {
            const idx = (y * qrSize + x) * 4;
            const r = pixels[idx];
            const g = pixels[idx + 1];
            const b = pixels[idx + 2];
            const brightness = (r + g + b) / 3;

            if (brightness < 128) {
              const px = ((x / qrSize) - 0.5) * 3;
              const py = (0.5 - (y / qrSize)) * 3;
              const pz = (Math.random() - 0.5) * 0.1;
              positions.push(px, py, pz);
            }
          }
        }
      }

      // Completar hasta particleCount
      while (positions.length < particleCount * 3) {
        const idx = Math.floor(Math.random() * (positions.length / 3)) * 3;
        positions.push(
          positions[idx] + (Math.random() - 0.5) * 0.1,
          positions[idx + 1] + (Math.random() - 0.5) * 0.1,
          positions[idx + 2] + (Math.random() - 0.5) * 0.1
        );
      }

      return new Float32Array(positions.slice(0, particleCount * 3));
    },
    [particleCount]
  );

  // Cargar imagen del QR y generar posiciones
  useEffect(() => {
    if (!qrImageSrc) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const qrPos = generateQRPositions(img);
      setQrPositions(qrPos);

      const treePos = generateTreePositions(particleCount, config);
      setParticlePositions(treePos.positions);
      setTreeColors(treePos.colors);
      setIsLoaded(true);
    };
    img.src = qrImageSrc;
  }, [qrImageSrc, generateQRPositions, particleCount, config]);

  // Hover para cambiar entre QR y 3D
  const handleMouseEnter = useCallback(() => {
    if (isLoaded) setIs3D(true);
  }, [isLoaded]);

  const handleMouseLeave = useCallback(() => {
    if (isLoaded) setIs3D(false);
  }, [isLoaded]);

  // Animacion de entrada
  useEffect(() => {
    if (containerRef.current) {
      gsap.from(containerRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power2.out",
      });
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={`qr3d-tree ${className}`}
      style={{ width: size, height: size }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* QR Estatico */}
      <div className={`qr3d-tree__qr ${is3D ? "qr3d-tree__qr--hidden" : ""}`}>
        {qrImageSrc ? (
          <img
            src={qrImageSrc}
            alt="QR Code"
            className="qr3d-tree__qr-image"
            draggable={false}
          />
        ) : (
          <div className="qr3d-tree__qr-placeholder">
            <span>QR</span>
          </div>
        )}
      </div>

      {/* Canvas 3D */}
      <div
        className={`qr3d-tree__3d ${is3D ? "qr3d-tree__3d--visible" : ""}`}
        style={{ background: config.background }}
      >
        {isLoaded && qrPositions && particlePositions && treeColors && (
          <Canvas
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <Scene3D
              qrPositions={qrPositions}
              particlePositions={particlePositions}
              treeColors={treeColors}
              is3D={is3D}
              ambient={config.ambient}
            />
          </Canvas>
        )}
      </div>

      {/* Indicador de estado */}
      <div className="qr3d-tree__state">
        {is3D ? config.name : "QR"}
      </div>
    </div>
  );
}

export default QR3DTree;
