import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function TradingGlobe() {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const globeRef = useRef(null);
  const frameId = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance"
    });

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Create wireframe globe
    const sphereGeometry = new THREE.SphereGeometry(5, 64, 32);
    
    // Create wireframe material with neon effect
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#00E5FF'),
      wireframe: true,
      transparent: true,
      opacity: 0.6
    });

    const globe = new THREE.Mesh(sphereGeometry, wireframeMaterial);
    scene.add(globe);

    // Create glow effect
    const glowGeometry = new THREE.SphereGeometry(5.2, 32, 16);
    const glowMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0.0 },
        color: { value: new THREE.Color('#6C5CE7') }
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPositionNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPositionNormal = normalize((modelViewMatrix * vec4(position, 1.0)).xyz);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 color;
        varying vec3 vNormal;
        varying vec3 vPositionNormal;
        void main() {
          float intensity = pow(0.4 - dot(vNormal, vPositionNormal), 2.0);
          intensity += sin(time * 2.0) * 0.1;
          gl_FragColor = vec4(color, intensity);
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true
    });

    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    scene.add(glow);

    // Create trading arcs/lines
    const createTradingArc = (startLat, startLng, endLat, endLng, color) => {
      const start = latLngToVector3(startLat, startLng, 5);
      const end = latLngToVector3(endLat, endLng, 5);
      
      // Create curved line
      const mid = new THREE.Vector3()
        .addVectors(start, end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(8);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const points = curve.getPoints(50);
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      
      const material = new THREE.LineBasicMaterial({
        color: new THREE.Color(color),
        transparent: true,
        opacity: 0.8,
        linewidth: 3
      });

      const line = new THREE.Line(geometry, material);
      return line;
    };

    // Helper function to convert lat/lng to 3D coordinates
    const latLngToVector3 = (lat, lng, radius) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);

      return new THREE.Vector3(
        -radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    // Add trading routes
    const tradingRoutes = [
      { start: [28.6139, 77.2090], end: [25.2048, 55.2708], color: '#FF0080' }, // Delhi to Dubai
      { start: [40.7128, -74.0060], end: [51.5074, -0.1278], color: '#00E5FF' }, // NYC to London
      { start: [35.6762, 139.6503], end: [-33.8688, 151.2093], color: '#6C5CE7' }, // Tokyo to Sydney
      { start: [55.7558, 37.6176], end: [1.3521, 103.8198], color: '#FF0080' }, // Moscow to Singapore
    ];

    tradingRoutes.forEach(route => {
      const arc = createTradingArc(
        route.start[0], route.start[1],
        route.end[0], route.end[1],
        route.color
      );
      scene.add(arc);
    });

    // Add points for major trading centers
    const tradingPoints = [
      [28.6139, 77.2090], // Delhi
      [25.2048, 55.2708], // Dubai  
      [40.7128, -74.0060], // NYC
      [51.5074, -0.1278], // London
      [35.6762, 139.6503], // Tokyo
      [-33.8688, 151.2093], // Sydney
    ];

    tradingPoints.forEach(point => {
      const position = latLngToVector3(point[0], point[1], 5.1);
      const pointGeometry = new THREE.SphereGeometry(0.1, 8, 8);
      const pointMaterial = new THREE.MeshBasicMaterial({
        color: '#FFFFFF',
        transparent: true,
        opacity: 0.9
      });
      const pointMesh = new THREE.Mesh(pointGeometry, pointMaterial);
      pointMesh.position.copy(position);
      
      // Add glow to points
      const pointGlow = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 8, 8),
        new THREE.MeshBasicMaterial({
          color: '#00E5FF',
          transparent: true,
          opacity: 0.5,
          blending: THREE.AdditiveBlending
        })
      );
      pointGlow.position.copy(position);
      
      scene.add(pointMesh);
      scene.add(pointGlow);
    });

    // Camera position
    camera.position.z = 15;
    camera.position.y = 2;
    camera.lookAt(0, 0, 0);

    // Store references
    sceneRef.current = scene;
    rendererRef.current = renderer;
    globeRef.current = globe;

    // Animation loop
    const animate = (time) => {
      if (!globeRef.current || !rendererRef.current) return;

      // Rotate globe
      globeRef.current.rotation.y += 0.005;
      glow.rotation.y += 0.003;

      // Update glow shader
      glowMaterial.uniforms.time.value = time * 0.001;

      // Animate trading arcs opacity
      scene.traverse((child) => {
        if (child.type === 'Line') {
          child.material.opacity = 0.4 + 0.4 * Math.sin(time * 0.002 + child.id);
        }
      });

      rendererRef.current.render(scene, camera);
      frameId.current = requestAnimationFrame(animate);
    };

    animate(0);

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current) return;
      
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      if (frameId.current) {
        cancelAnimationFrame(frameId.current);
      }
      window.removeEventListener('resize', handleResize);
      
      if (rendererRef.current && container.contains(rendererRef.current.domElement)) {
        container.removeChild(rendererRef.current.domElement);
      }
      
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full relative rounded-full overflow-hidden"
      style={{ 
        background: 'radial-gradient(circle at center, rgba(108, 92, 231, 0.1) 0%, transparent 70%)',
      }}
    >
      {/* Fallback loading state */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-32 h-32 border-2 border-[#00E5FF] border-t-transparent rounded-full animate-spin opacity-20"></div>
      </div>
      
      {/* Scanline effect overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: `repeating-linear-gradient(
            0deg,
            transparent 0px,
            transparent 4px,
            rgba(0, 229, 255, 0.1) 4px,
            rgba(0, 229, 255, 0.1) 6px
          )`
        }}
      />
    </div>
  );
}