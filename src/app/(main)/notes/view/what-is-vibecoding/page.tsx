

'use client';

import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { notes as allNotes } from '@/lib/data';

export default function VibeCoding3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showNotes, setShowNotes] = useState(false);

  // Refs for Three.js objects
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const transitionOrbRef = useRef<THREE.Mesh | null>(null);
  const sceneElementsRef = useRef<any>({});
  
  const note = allNotes.find(n => n.id === 'note-vibecoding');
  const pageTitle = note ? note.title : "Why Everyone is Talking About Vibecoding";


  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    cameraRef.current = camera; // Store camera in ref

    
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x0a0a14, 1);
    currentMount.appendChild(renderer.domElement);

    camera.position.z = 8;
    camera.position.y = 1;

    // Enhanced Lighting
    const ambientLight = new THREE.AmbientLight(0x8b5cf6, 0.4);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xa78bfa, 2);
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const purpleLight1 = new THREE.PointLight(0x8b5cf6, 4, 30);
    purpleLight1.position.set(-6, 4, 4);
    scene.add(purpleLight1);

    const purpleLight2 = new THREE.PointLight(0x6b4ce6, 3, 25);
    purpleLight2.position.set(6, -4, 2);
    scene.add(purpleLight2);

    const accentLight = new THREE.PointLight(0xc4b5fd, 2, 20);
    accentLight.position.set(0, 0, 8);
    scene.add(accentLight);

    // Main Code Display Panel
    const mainGroup = new THREE.Group();
    
    // Large holographic screen
    const screenGeometry = new THREE.PlaneGeometry(5, 6);
    const screenMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1e1b3e,
      metalness: 0.3,
      roughness: 0.1,
      transparent: true,
      opacity: 0.85,
      emissive: 0x1e1b3e,
      emissiveIntensity: 0.1,
      side: THREE.DoubleSide
    });
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    mainGroup.add(screen);

    // Glowing border frame
    const frameShape = new THREE.Shape();
    frameShape.moveTo(-2.6, -3.1);
    frameShape.lineTo(2.6, -3.1);
    frameShape.lineTo(2.6, 3.1);
    frameShape.lineTo(-2.6, 3.1);
    frameShape.lineTo(-2.6, -3.1);

    const holePath = new THREE.Path();
    holePath.moveTo(-2.5, -3);
    holePath.lineTo(2.5, -3);
    holePath.lineTo(2.5, 3);
    holePath.lineTo(-2.5, 3);
    holePath.lineTo(-2.5, -3);
    frameShape.holes.push(holePath);

    const frameGeometry = new THREE.ShapeGeometry(frameShape);
    const frameMaterial = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.8,
      metalness: 0.9,
      roughness: 0.1
    });
    const frame = new THREE.Mesh(frameGeometry, frameMaterial);
    frame.position.z = 0.01;
    mainGroup.add(frame);

    // Central Glowing Orb
    const centralOrbGeometry = new THREE.SphereGeometry(0.3, 32, 32);
    const centralOrbMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xffffff,
        emissiveIntensity: 35,
        metalness: 0,
        roughness: 0.5
    });
    const centralOrb = new THREE.Mesh(centralOrbGeometry, centralOrbMaterial);
    centralOrb.position.z = 0.2;
    mainGroup.add(centralOrb);

    const centralLight = new THREE.PointLight(0xffffff, 60, 20);
    centralLight.position.z = 0.2;
    mainGroup.add(centralLight);

    // Code Lines - More prominent and varied
    const codeLines: { mesh: THREE.Mesh; baseY: number; phase: number; }[] = [];
    const lineConfigs = [
      { width: 3.8, y: 2.3, color: 0xa78bfa },
      { width: 2.8, y: 1.7, color: 0x9333ea },
      { width: 3.4, y: 1.1, color: 0xa78bfa },
      { width: 2.2, y: 0.5, color: 0x9333ea },
      { width: 3.6, y: -0.1, color: 0x6b4ce6 },
      { width: 2.6, y: -0.7, color: 0xa78bfa },
      { width: 3.2, y: -1.3, color: 0x6b4ce6 },
      { width: 2.4, y: -1.9, color: 0x9333ea },
      { width: 3.0, y: -2.5, color: 0xa78bfa }
    ];

    lineConfigs.forEach((config, i) => {
      const lineGeometry = new THREE.BoxGeometry(config.width, 0.22, 0.08);
      const lineMaterial = new THREE.MeshStandardMaterial({
        color: config.color,
        emissive: config.color,
        emissiveIntensity: 0.4,
        metalness: 0.6,
        roughness: 0.2
      });
      const line = new THREE.Mesh(lineGeometry, lineMaterial);
      line.position.set(Math.sin(i * 0.5) * 0.1, config.y, 0.1);
      mainGroup.add(line);
      codeLines.push({ mesh: line, baseY: config.y, phase: i * 0.5 });
    });

    scene.add(mainGroup);

    // Large Floating Brackets
    const createBracket3D = (isLeft: boolean) => {
      const bracketGroup = new THREE.Group();
      
      const curve = new THREE.CubicBezierCurve3(
        new THREE.Vector3(0, -1.5, 0),
        new THREE.Vector3(isLeft ? -1 : 1, -1, 0),
        new THREE.Vector3(isLeft ? -1 : 1, 1, 0),
        new THREE.Vector3(0, 1.5, 0)
      );

      const tubeGeometry = new THREE.TubeGeometry(curve, 40, 0.15, 12, false);
      const tubeMaterial = new THREE.MeshStandardMaterial({
        color: 0xa78bfa,
        emissive: 0x8b5cf6,
        emissiveIntensity: 0.6,
        metalness: 0.8,
        roughness: 0.2
      });
      const tube = new THREE.Mesh(tubeGeometry, tubeMaterial);
      bracketGroup.add(tube);

      bracketGroup.position.set(isLeft ? -2.8 : 2.8, 0, 0.5);
      scene.add(bracketGroup);
      return bracketGroup;
    };

    const leftBracket = createBracket3D(true);
    const rightBracket = createBracket3D(false);

    // Particle Cloud System
    const particleCount = 400;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 6 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) + (Math.random() - 0.5) * 3;
      positions[i3 + 2] = radius * Math.cos(phi);
      
      const purpleShade = 0.7 + Math.random() * 0.1;
      const color = new THREE.Color().setHSL(purpleShade, 0.85, 0.55 + Math.random() * 0.2);
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
      
      sizes[i] = 0.08 + Math.random() * 0.1;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    // Orbital Rings
    const rings: { mesh: THREE.Mesh; speed: number; }[] = [];
    for (let i = 0; i < 4; i++) {
      const ringGeometry = new THREE.TorusGeometry(2 + i * 1.2, 0.08, 16, 60);
      const ringMaterial = new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.5,
        transparent: true,
        opacity: 0.35,
        metalness: 0.9,
        roughness: 0.1
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = Math.PI / 2 + (i * 0.15);
      ring.rotation.y = i * 0.2;
      scene.add(ring);
      rings.push({ mesh: ring, speed: 0.15 + i * 0.08 });
    }

    // Floating geometric shapes
    const shapes: THREE.Mesh[] = [];
    
    // Octahedron
    const octaGeo = new THREE.OctahedronGeometry(0.6);
    const octaMat = new THREE.MeshStandardMaterial({
      color: 0x9333ea,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.4,
      metalness: 0.8,
      roughness: 0.2,
      wireframe: true
    });
    const octa = new THREE.Mesh(octaGeo, octaMat);
    octa.position.set(-5, 3, -2);
    scene.add(octa);
    shapes.push(octa);

    // Icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(0.5);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.4,
      metalness: 0.8,
      roughness: 0.2,
      wireframe: true
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    ico.position.set(5, -3, -2);
    scene.add(ico);
    shapes.push(ico);

    // Transition Orb (hidden initially)
    const orbGeometry = new THREE.SphereGeometry(0.5, 32, 32);
    const orbMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 2,
      transparent: true,
      opacity: 0,
      metalness: 0.3,
      roughness: 0.1
    });
    const transitionOrb = new THREE.Mesh(orbGeometry, orbMaterial);
    transitionOrb.position.set(0, -4, 5);
    scene.add(transitionOrb);
    transitionOrbRef.current = transitionOrb;

    // Store all scene elements for zoom animation
    sceneElementsRef.current = {
      mainGroup,
      leftBracket,
      rightBracket,
      particles: particleSystem,
      rings: rings.map(r => r.mesh), // store only meshes
      shapes: shapes
    };

    setLoaded(true);

    // Animation Loop
    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.01;

      // Animate main panel
      mainGroup.rotation.y = Math.sin(time * 0.4) * 0.12;
      mainGroup.rotation.x = Math.cos(time * 0.3) * 0.06;
      mainGroup.position.y = Math.sin(time * 0.6) * 0.2;


       // Animate central orb
       centralLight.intensity = 50 + Math.sin(time * 3) * 25;
       (centralOrb.material as THREE.MeshStandardMaterial).emissiveIntensity = 30 + Math.sin(time * 3) * 15;
       centralOrb.scale.y = 1 + Math.sin(time * 3) * 0.05;

      // Pulse code lines
      codeLines.forEach((line) => {
        (line.mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.4 + Math.sin(time * 2.5 + line.phase) * 0.3;
        line.mesh.scale.x = 1 + Math.sin(time * 1.8 + line.phase) * 0.04;
        line.mesh.position.y = line.baseY + Math.sin(time * 1.5 + line.phase) * 0.1;
        line.mesh.position.x = Math.sin(time * 1.2 + line.phase) * 0.4;
      });

      // Animate brackets
      leftBracket.position.x = -2.8 + Math.sin(time * 1.1) * 0.4;
      leftBracket.position.y = Math.cos(time * 0.9) * 0.3;
      leftBracket.rotation.z = Math.sin(time * 0.5) * 0.1;

      rightBracket.position.x = 2.8 - Math.sin(time * 1.1) * 0.4;
      rightBracket.position.y = Math.cos(time * 0.9) * 0.3;
      rightBracket.rotation.z = -Math.sin(time * 0.5) * 0.1;

      // Rotate particle system and make it shine
      particleSystem.rotation.y = time * 0.08;
      particleSystem.rotation.x = Math.sin(time * 0.3) * 0.2;
      (particleSystem.material as THREE.PointsMaterial).size = 0.15 + Math.sin(time * 1.5) * 0.05;


      // Animate rings
      rings.forEach((ring) => {
        ring.mesh.rotation.z += ring.speed * 0.01;
        (ring.mesh.material as THREE.MeshStandardMaterial).opacity = 0.25 + Math.sin(time * 1.5) * 0.15;
      });

      // Rotate shapes
      shapes.forEach((shape, i) => {
        shape.rotation.x += 0.01 * (i + 1);
        shape.rotation.y += 0.015 * (i + 1);
        shape.position.y += Math.sin(time * 1.2 + i) * 0.01;
      });

      // Dynamic lighting
      purpleLight1.intensity = 3.5 + Math.sin(time * 2) * 0.8;
      purpleLight2.intensity = 2.5 + Math.cos(time * 1.8) * 0.6;
      accentLight.intensity = 2 + Math.sin(time * 2.5) * 0.5;

      // Animate transition orb
      if (transitionOrbRef.current) {
        transitionOrbRef.current.rotation.x += 0.02;
        transitionOrbRef.current.rotation.y += 0.03;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Mouse interaction
    let targetX = 0, targetY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      if (!cameraRef.current) return;
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = -(e.clientY / window.innerHeight) * 2 + 1;
      
      cameraRef.current.position.x += (targetX * 1.2 - cameraRef.current.position.x) * 0.05;
      cameraRef.current.position.y += (targetY * 1.2 + 1 - cameraRef.current.position.y) * 0.05;
      cameraRef.current.lookAt(0, 0, 0);
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      if (!cameraRef.current || !currentMount) return;
      cameraRef.current.aspect = currentMount.clientWidth / currentMount.clientHeight;
      cameraRef.current.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [router]);

  const handleStartTransition = () => {
    if (isTransitioning || !transitionOrbRef.current || !cameraRef.current) return;
    
    setIsTransitioning(true);
    const orb = transitionOrbRef.current as THREE.Mesh<THREE.SphereGeometry, THREE.MeshStandardMaterial>;
    const elements = sceneElementsRef.current;
    const camera = cameraRef.current;
    
    // Animation parameters
    const duration = 1500; // 1.5 seconds for orb expansion
    const startTime = Date.now();
    const startScale = 0.5;
    const endScale = 100;
    const startOpacity = 0;
    const endOpacity = 1;
    const startIntensity = 2;
    const endIntensity = 15;
    
    // Store initial camera position
    const initialCameraZ = 8; // Match initial setup
    const endCameraZ = 2;
    
    const animateTransition = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (ease-in with acceleration)
      const eased = progress * progress * progress;
      
      // Scale the orb exponentially
      const currentScale = startScale + (endScale - startScale) * eased;
      orb.scale.set(currentScale, currentScale, currentScale);
      
      // Fade in opacity
      const currentOpacity = startOpacity + (endOpacity - startOpacity) * Math.min(progress * 1.5, 1);
      orb.material.opacity = currentOpacity;
      
      // Increase intensity dramatically
      const currentIntensity = startIntensity + (endIntensity - startIntensity) * eased;
      orb.material.emissiveIntensity = currentIntensity;
      
      // Move orb forward to camera
      orb.position.z = 5 - (12 * eased);
      orb.position.y = -4 + (4 * eased);
      
      // Zoom in all scene elements dramatically
      if (elements.mainGroup) {
        // Main panel zooms in and rotates
        elements.mainGroup.position.z = (eased * 20);
        elements.mainGroup.scale.setScalar(1 + eased * 3);
        elements.mainGroup.rotation.y = Math.sin(eased * Math.PI) * 0.5;
        elements.mainGroup.rotation.x = Math.cos(eased * Math.PI) * 0.3;
      }
      
      if (elements.leftBracket) {
        elements.leftBracket.position.z = 0.5 + (eased * 15);
        elements.leftBracket.position.x = -3.8 - (eased * 2);
        elements.leftBracket.scale.setScalar(1 + eased * 2.5);
        elements.leftBracket.rotation.y = eased * Math.PI;
      }
      
      if (elements.rightBracket) {
        elements.rightBracket.position.z = 0.5 + (eased * 15);
        elements.rightBracket.position.x = 3.8 + (eased * 2);
        elements.rightBracket.scale.setScalar(1 + eased * 2.5);
        elements.rightBracket.rotation.y = -eased * Math.PI;
      }
      
      if (elements.particles) {
        elements.particles.position.z = (eased * 15);
        elements.particles.scale.setScalar(1 + eased * 2.5);
        elements.particles.rotation.y += eased * 0.1;
      }
      
      if (elements.rings) {
        elements.rings.forEach((ring: THREE.Mesh, i: number) => {
          ring.position.z = -2 + (eased * (15 + i * 3));
          ring.scale.setScalar(1 + eased * 2);
          ring.rotation.z += eased * 0.2;
        });
      }
      
      if (elements.shapes) {
        elements.shapes.forEach((shape: THREE.Mesh, i: any) => {
          shape.position.z += eased * 0.5;
          shape.scale.setScalar(1 + eased * 3);
          shape.rotation.x += eased * 0.3;
          shape.rotation.y += eased * 0.3;
        });
      }
      
      // Move camera forward for intense zoom effect
      const currentCameraZ = initialCameraZ - ((initialCameraZ - endCameraZ) * eased * 2);
      camera.position.z = currentCameraZ;
      camera.position.y = 1 - (eased * 1);
      
      if (progress < 1) {
        requestAnimationFrame(animateTransition);
      } else {
        // Hold the white screen for a moment
        setTimeout(() => {
          // Navigate to notes page
          setShowNotes(true);
          
          // Reset the orb and elements for potential future use
          setTimeout(() => {
            setIsTransitioning(false);
            orb.material.opacity = 0;
            orb.scale.set(0.5, 0.5, 0.5);
            orb.position.set(0, -4, 5);
            orb.material.emissiveIntensity = 2;
            
            // Reset all elements
            if (elements.mainGroup) {
              elements.mainGroup.position.z = 0;
              elements.mainGroup.scale.setScalar(1);
            }
            if (elements.leftBracket) {
              elements.leftBracket.position.z = 0.5;
              elements.leftBracket.scale.setScalar(1);
            }
            if (elements.rightBracket) {
              elements.rightBracket.position.z = 0.5;
              elements.rightBracket.scale.setScalar(1);
            }
            if (elements.particles) {
              elements.particles.position.z = 0;
              elements.particles.scale.setScalar(1);
            }
            if (elements.rings) {
              elements.rings.forEach((ring: THREE.Mesh, i: any) => {
                ring.position.z = -2;
                ring.scale.setScalar(1);
              });
            }
            if (elements.shapes) {
              elements.shapes.forEach((shape: THREE.Mesh) => {
                shape.scale.setScalar(1);
              });
            }
            camera.position.z = initialCameraZ;
            
          }, 500);
        }, 300);
      }
    };
    
    animateTransition();
  };

  // If notes should be shown, render the notes component instead
  if (showNotes) {
    return <VibecodingNotes />;
  }

  return (
    <div className="relative w-full h-screen bg-[#0a0a14] overflow-hidden">
      <div ref={mountRef} className="w-full h-full" />
      
      {/* White Overlay for Complete Shine Effect */}
      <div 
        className={`
          absolute inset-0 bg-white pointer-events-none
          transition-opacity duration-500
          ${isTransitioning ? 'opacity-100' : 'opacity-0'}
        `}
        style={{
          mixBlendMode: 'screen',
          zIndex: 50
        }}
      />
      
      {loaded && (
        <>
          <div className={`
            absolute top-0 left-0 right-0 p-8 pointer-events-none
            transition-all duration-1000
            ${isTransitioning ? 'opacity-0 scale-110 blur-sm' : 'opacity-100 scale-100'}
          `}>
            <div className="max-w-4xl mx-auto text-center">
              <button
                onClick={() => router.back()}
                className="absolute left-4 top-4 text-white p-2 rounded-full hover:bg-white/10 transition-colors pointer-events-auto"
              >
                <ArrowLeft className="w-6 h-6" />
                <span className="sr-only">Back</span>
              </button>
              <h1 
                className="text-5xl md:text-7xl font-wordmark mb-2"
                style={{
                  background: 'linear-gradient(to bottom, #FFFFFF 45%, #3706EB 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {pageTitle}
              </h1>
              <p 
                className="text-lg text-purple-300 font-bold font-body"
                style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)'}}
              >
                Introduction to AI-Powered Development
              </p>
            </div>
          </div>
          
          {/* Start Button */}
          <div className={`
            absolute bottom-12 left-0 right-0 flex justify-center pointer-events-auto
            transition-all duration-1000
            ${isTransitioning ? 'opacity-0 scale-90 blur-sm' : 'opacity-100 scale-100'}
          `}>
            <button
              onClick={handleStartTransition}
              disabled={isTransitioning}
              className={`
                group relative px-12 py-5 text-xl font-bold text-white
                bg-gradient-to-r from-purple-600 to-purple-500
                rounded-full shadow-2xl
                transform transition-all duration-300
                hover:scale-110 hover:shadow-purple-500/50
                active:scale-95
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
            >
              <span className="relative z-10 flex items-center gap-3">
                Start Experience
                <svg 
                  className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-purple-400 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// Simplified 3D Background Component for Notes Page
function ThreeDBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const currentMount: HTMLDivElement = mountRef.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    camera.position.z = 8;
    camera.position.y = 1;

    // Enhanced Lighting
    const ambientLight = new THREE.AmbientLight(0x8b5cf6, 0.4);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xa78bfa, 2);
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const purpleLight1 = new THREE.PointLight(0x8b5cf6, 4, 30);
    purpleLight1.position.set(-6, 4, 4);
    scene.add(purpleLight1);

    const purpleLight2 = new THREE.PointLight(0x6b4ce6, 3, 25);
    purpleLight2.position.set(6, -4, 2);
    scene.add(purpleLight2);

    const accentLight = new THREE.PointLight(0xc4b5fd, 2, 20);
    accentLight.position.set(0, 0, 8);
    scene.add(accentLight);

    // Central Glowing Orb - MAIN FEATURE
    const orbGeometry = new THREE.SphereGeometry(0.8, 32, 32);
    const orbMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 1.5,
      transparent: true,
      opacity: 0.9,
      metalness: 0.3,
      roughness: 0.1
    });
    const centralOrb = new THREE.Mesh(orbGeometry, orbMaterial);
    centralOrb.position.set(0, 0, 0);
    scene.add(centralOrb);

    // Orb glow aura
    const glowGeometry = new THREE.SphereGeometry(1.2, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.2
    });
    const orbGlow = new THREE.Mesh(glowGeometry, glowMaterial);
    orbGlow.position.set(0, 0, 0);
    scene.add(orbGlow);

    // Particle system - Stars
    const particleCount = 400;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 6 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) + (Math.random() - 0.5) * 3;
      positions[i3 + 2] = radius * Math.cos(phi);
      
      const purpleShade = 0.7 + Math.random() * 0.1;
      const color = new THREE.Color().setHSL(purpleShade, 0.85, 0.55 + Math.random() * 0.2);
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Orbital Rings
    const rings: { mesh: THREE.Mesh; speed: number; }[] = [];
    for (let i = 0; i < 4; i++) {
      const ringGeometry = new THREE.TorusGeometry(2 + i * 1.2, 0.08, 16, 60);
      const ringMaterial = new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.5,
        transparent: true,
        opacity: 0.35,
        metalness: 0.9,
        roughness: 0.1
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = Math.PI / 2 + (i * 0.15);
      ring.rotation.y = i * 0.2;
      scene.add(ring);
      rings.push({ mesh: ring, speed: 0.15 + i * 0.08 });
    }

    // Floating geometric shapes
    const shapes: THREE.Mesh[] = [];
    
    // Octahedron
    const octaGeo = new THREE.OctahedronGeometry(0.6);
    const octaMat = new THREE.MeshStandardMaterial({
      color: 0x9333ea,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.4,
      metalness: 0.8,
      roughness: 0.2,
      wireframe: true
    });
    const octa = new THREE.Mesh(octaGeo, octaMat);
    octa.position.set(-5, 3, -2);
    scene.add(octa);
    shapes.push(octa);

    // Icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(0.5);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.4,
      metalness: 0.8,
      roughness: 0.2,
      wireframe: true
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    ico.position.set(5, -3, -2);
    scene.add(ico);
    shapes.push(ico);

    // Animation
    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.01;

      // Animate central orb - pulsing glow
      const pulse = 1.2 + Math.sin(time * 2) * 0.3;
      (centralOrb.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse;
      centralOrb.rotation.x += 0.005;
      centralOrb.rotation.y += 0.008;
      
      orbGlow.scale.setScalar(1 + Math.sin(time * 2) * 0.1);
      (orbGlow.material as THREE.MeshBasicMaterial).opacity = 0.15 + Math.sin(time * 2) * 0.08;

      // Rotate particle system
      particles.rotation.y = time * 0.08;
      particles.rotation.x = Math.sin(time * 0.3) * 0.2;

      // Animate rings
      rings.forEach((ring) => {
        ring.mesh.rotation.z += ring.speed * 0.01;
        (ring.mesh.material as THREE.MeshStandardMaterial).opacity = 0.25 + Math.sin(time * 1.5) * 0.15;
      });

      // Rotate shapes
      shapes.forEach((shape, i) => {
        shape.rotation.x += 0.01 * (i + 1);
        shape.rotation.y += 0.015 * (i + 1);
        shape.position.y += Math.sin(time * 1.2 + i) * 0.01;
      });

      // Dynamic lighting
      purpleLight1.intensity = 3.5 + Math.sin(time * 2) * 0.8;
      purpleLight2.intensity = 2.5 + Math.cos(time * 1.8) * 0.6;
      accentLight.intensity = 2 + Math.sin(time * 2.5) * 0.5;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" />;
}

// Notes Component
function VibecodingNotes() {
  const [currentPage, setCurrentPage] = useState(0);
  const [completedPages, setCompletedPages] = useState(new Set());
  const router = useRouter();

  const notes = [
    {
      title: "What is Vibecoding?",
      content: "AI + humans = faster, creative app building.",
      cost: "20 credits",
      icon: "💡",
      image: null
    },
    {
      title: "The Old Struggle",
      content: [
        "Building apps used to mean:",
        "• Memorizing syntax",
        "• Fixing endless bugs",
        "• Waiting weeks for results"
      ],
      icon: "😩",
      image: "frustrated developer with messy code screen"
    },
    {
      title: "The New Approach",
      content: [
        "With Vibecoding, you:",
        "• Describe your idea in plain English",
        "• AI builds the base instantly",
        "• You focus on design + creativity"
      ],
      icon: "✨",
      image: "speech bubble → AI → ready app mockup"
    },
    {
      title: "A Real Example",
      content: [
        'You say: "I want a to-do app with login + tasks."',
        "",
        "⚡ In minutes, AI gives you:",
        "• Login page",
        "• Task creation",
        "• Task completion"
      ],
      icon: "🎯",
      image: "mobile task app mockup"
    },
    {
      title: "Why 'Vibe'?",
      content: [
        "Traditional coding = debugging stress 😩",
        "Vibecoding = creative flow 🎶"
      ],
      icon: "🎵",
      image: "coder struggling vs creator vibing with AI"
    },
    {
      title: "Analogy",
      content: [
        "Think: Bicycle vs E-Bike",
        "",
        "Bike = you push everything yourself",
        "E-Bike = motor boosts your effort",
        "",
        "Vibecoding = AI motor 🚴‍♂️⚡"
      ],
      icon: "🚴‍♂️",
      image: "split-screen bike/e-bike visual"
    },
    {
      title: "What AI Handles",
      content: [
        "✅ Database setup",
        "✅ UI skeleton",
        "✅ Linking pages",
        "✅ Boilerplate code"
      ],
      icon: "🤖",
      image: "AI robot handling gears/code"
    },
    {
      title: "What YOU Handle",
      content: [
        "🎨 Design choices",
        "💡 Problem-solving",
        "🚀 Unique features"
      ],
      icon: "🎨",
      image: "person customizing colorful app screens"
    },
    {
      title: "Role of Coding Knowledge",
      content: [
        "❌ Not required to start.",
        "✅ Helpful for customization + power users."
      ],
      icon: "📚",
      image: "AI writes code, coder tweaks it"
    },
    {
      title: "Step Flow Diagram",
      content: [
        "1️⃣ Idea",
        "2️⃣ AI builds",
        "3️⃣ You refine",
        "4️⃣ App goes live"
      ],
      icon: "📊",
      image: "visual flowchart with icons"
    },
    {
      title: "Who Can Vibecode?",
      content: [
        "Students 🎓",
        "Entrepreneurs 💼",
        "Freelancers 🌍",
        "Hobbyists 🎮"
      ],
      icon: "👥",
      image: "group of people brainstorming with laptops + AI bot"
    },
    {
      title: "Limitations",
      content: [
        "⚠️ Not perfect!",
        "• Complex apps may need human coding",
        "• AI can generate errors",
        "• Custom designs may need tweaking"
      ],
      icon: "⚠️",
      image: "warning icon with code snippets"
    },
    {
      title: "Future of Vibecoding",
      content: [
        "Imagine:",
        "• Voice-based app creation",
        "• Auto-generated startups",
        "• AI + human co-pilots for everything"
      ],
      icon: "🚀",
      image: "futuristic hologram app builder"
    },
    {
      title: "Key Takeaway",
      content: [
        "Vibecoding = Creativity amplified.",
        "Anyone can build apps faster."
      ],
      icon: "💡",
      image: "lightbulb + rocket launch"
    },
    {
      title: "Wrap-Up",
      content: [
        "💡 You've just unlocked the basics of Vibecoding.",
        "👉 Ready to try your first project?"
      ],
      icon: "🎉",
      image: null
    }
  ];

  const handleNext = () => {
    if (currentPage < notes.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleComplete = () => {
    const newCompleted = new Set(completedPages);
    if (completedPages.has(currentPage)) {
      newCompleted.delete(currentPage);
    } else {
      newCompleted.add(currentPage);
    }
    setCompletedPages(newCompleted);
  };

  const currentNote = notes[currentPage];
  const isCompleted = completedPages.has(currentPage);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* 3D Animated Background - Full scene like main page */}
      <div className="absolute inset-0">
        <ThreeDBackground />
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 pt-8 pb-6 px-6">
        <div className="max-w-4xl mx-auto relative">
          <button
            onClick={() => router.back()}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-white p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
            <span className="sr-only">Back</span>
          </button>
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              Vibe<span className="text-purple-500">coding</span>
            </h1>
            <p className="text-purple-300 text-sm">Introduction to AI-Powered Development</p>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative z-10 px-6 mb-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-purple-400 text-sm font-medium">
              Progress: {currentPage + 1} / {notes.length}
            </span>
            <span className="text-purple-500 text-sm">
              • {completedPages.size} completed
            </span>
          </div>
          <div className="w-full h-2 bg-purple-950/50 rounded-full overflow-hidden backdrop-blur-sm">
            <div
              className="h-full bg-gradient-to-r from-purple-600 to-purple-400 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${((currentPage + 1) / notes.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Note Card */}
      <div className="relative z-10 px-6 pb-32">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-900/30 to-purple-950/30 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 md:p-12 shadow-2xl shadow-purple-500/20 min-h-[500px] flex flex-col">
            {/* Note header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="text-5xl">{currentNote.icon}</div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-1">
                    {currentNote.title}
                  </h2>
                  {currentNote.cost && (
                    <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                      💳 {currentNote.cost}
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={handleComplete}
                className={`
                  p-3 rounded-full transition-all duration-300
                  ${isCompleted 
                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/50' 
                    : 'bg-purple-500/20 text-purple-400 hover:bg-purple-500/30'
                  }
                `}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </button>
            </div>

            {/* Note content */}
            <div className="flex-grow mb-8">
              <div className="text-lg md:text-xl text-purple-100 space-y-3">
                {Array.isArray(currentNote.content) ? (
                  currentNote.content.map((line, idx) => (
                    <p key={idx} className="leading-relaxed">
                      {line}
                    </p>
                  ))
                ) : (
                  <p className="text-2xl leading-relaxed">{currentNote.content}</p>
                )}
              </div>

              {/* Image placeholder */}
              {currentNote.image && (
                <div className="mt-8 p-6 bg-purple-950/40 border border-purple-500/20 rounded-2xl">
                  <div className="flex items-center justify-center h-48 text-purple-400/60 text-center">
                    <div>
                      <div className="text-4xl mb-2">🖼️</div>
                      <p className="text-sm italic">{currentNote.image}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Page indicator dots */}
            <div className="flex justify-center gap-2 mb-6">
              {notes.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentPage(idx)}
                  className={`
                    h-2 rounded-full transition-all duration-300
                    ${idx === currentPage 
                      ? 'w-8 bg-purple-500' 
                      : completedPages.has(idx)
                      ? 'w-2 bg-green-500'
                      : 'w-2 bg-purple-500/30 hover:bg-purple-500/50'
                    }
                  `}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="fixed bottom-8 left-0 right-0 z-20">
        <div className="max-w-4xl mx-auto px-6 flex justify-between items-center">
          <button
            onClick={handlePrev}
            disabled={currentPage === 0}
            className={`
              flex items-center gap-2 px-6 py-4 rounded-full font-semibold
              transition-all duration-300 transform
              ${currentPage === 0
                ? 'bg-purple-900/30 text-purple-700 cursor-not-allowed opacity-50'
                : 'bg-purple-600 text-white hover:bg-purple-500 hover:scale-105 shadow-lg shadow-purple-500/30'
              }
            `}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </button>

          <button
            className="px-6 py-4 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0_0_24_24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            Save
          </button>

          <button
            onClick={handleNext}
            disabled={currentPage === notes.length - 1}
            className={`
              flex items-center gap-2 px-6 py-4 rounded-full font-semibold
              transition-all duration-300 transform
              ${currentPage === notes.length - 1
                ? 'bg-purple-900/30 text-purple-700 cursor-not-allowed opacity-50'
                : 'bg-purple-600 text-white hover:bg-purple-500 hover:scale-105 shadow-lg shadow-purple-500/30'
              }
            `}
          >
            Next
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Final page actions */}
      {currentPage === notes.length - 1 && (
        <div className="fixed bottom-28 left-0 right-0 z-20 px-6">
          <div className="max-w-4xl mx-auto flex justify-center gap-4">
            <button className="px-8 py-4 bg-green-600 hover:bg-green-500 text-white rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/30 flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Mark Complete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

    
    

    




    

    

    





    