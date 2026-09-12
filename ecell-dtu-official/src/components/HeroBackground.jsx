"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

// --- Simplex Noise GLSL Functions ---
const noiseGLSL = `
// 3D Simplex Noise by Ian McEwan, Stefan Gustavson (Ashima Arts)
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

float snoise(vec3 v){
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 = v - i + dot(i, C.xxx) ;

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;

  i = mod(i, 289.0 );
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

  float n_ = 0.142857142857;
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = a0.xyz;
  vec3 p1 = a0.yzw;
  vec3 p2 = a1.xyz;
  vec3 p3 = a1.yzw;

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                dot(p2,x2), dot(p3,x3) ) );
}
`;

// --- Fluid Vertex Shader (Subdued, Smooth, GPU-Optimized) ---
const fluidVertexShader = `
${noiseGLSL}

uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;

varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec3 vWorldPosition;
varying float vDisplacement;

float getDisplacement(vec3 p) {
  float t = uTime * 0.18;
  vec3 q1 = p * 0.6 + vec3(t * 0.3, t * 0.22, t * 0.15);
  vec3 q2 = p * 1.2 - vec3(t * 0.35, t * 0.25, t * 0.18);
  
  float n1 = snoise(q1);
  float n2 = snoise(q2);
  
  float d = (n1 * 0.65 + n2 * 0.35) * (0.24 + uScroll * 0.12);

  // Gentle mouse wave
  float mouseDist = length(p.xy - uMouse * 2.0);
  d += sin(mouseDist * 2.5 - uTime * 1.8) * 0.03 * (1.0 - clamp(mouseDist * 0.4, 0.0, 1.0));

  return d;
}

void main() {
  vec3 pos = position;
  float disp = getDisplacement(pos);
  vec3 displacedPosition = pos + normal * disp;
  vDisplacement = disp;

  // Robust orthogonal tangent basis
  vec3 v1 = vec3(normal.z, 0.0, -normal.x);
  if (length(v1) < 0.001) {
    v1 = vec3(0.0, -normal.z, normal.y);
  }
  vec3 tangent = normalize(v1);
  vec3 bitangent = normalize(cross(normal, tangent));

  float eps = 0.025;
  vec3 p1 = pos + tangent * eps;
  vec3 p2 = pos + bitangent * eps;
  
  vec3 disp1 = p1 + normal * getDisplacement(p1);
  vec3 disp2 = p2 + normal * getDisplacement(p2);

  vec3 computedNormal = normalize(cross(disp1 - displacedPosition, disp2 - displacedPosition));
  if (dot(computedNormal, normal) < 0.0) {
    computedNormal = -computedNormal;
  }

  vec4 worldPos = modelMatrix * vec4(displacedPosition, 1.0);
  vWorldPosition = worldPos.xyz;

  vec4 mvPosition = viewMatrix * worldPos;
  vViewPosition = -mvPosition.xyz;
  vNormal = normalize(normalMatrix * computedNormal);

  gl_Position = projectionMatrix * mvPosition;
}
`;

// --- Fluid Fragment Shader (Dark Obsidian / Subdued Midnight Glow) ---
const fluidFragmentShader = `
uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uColorBase;
uniform vec3 uColorIndigo;
uniform vec3 uColorElectric;
uniform vec3 uColorViolet;

varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec3 vWorldPosition;
varying float vDisplacement;

void main() {
  vec3 viewDir = normalize(vViewPosition);
  vec3 normal = normalize(vNormal);

  // Soft Fresnel rim lighting
  float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.0);
  float outerRim = pow(1.0 - max(dot(viewDir, normal), 0.0), 5.5);

  // Light source tracking mouse cursor
  vec3 lightPos = vec3(uMouse.x * 4.0, uMouse.y * 3.0, 4.0);
  vec3 lightDir = normalize(lightPos - vWorldPosition);
  float diff = max(dot(normal, lightDir), 0.0);

  // Soft specular sheen
  vec3 halfVector = normalize(lightDir + viewDir);
  float spec = pow(max(dot(normal, halfVector), 0.0), 24.0);

  // Deep obsidian/midnight baseline
  vec3 color = uColorBase;
  
  // Indigo topology shading
  color = mix(color, uColorIndigo, clamp(vDisplacement * 1.5 + 0.3, 0.0, 1.0) * 0.7);
  
  // Subdued electric blue on lit angle
  color = mix(color, uColorElectric, diff * 0.35);
  
  // Subdued, elegant rim glow
  vec3 dynamicRim = mix(uColorElectric, uColorViolet, sin(uTime * 0.4 + vDisplacement * 2.0) * 0.5 + 0.5);
  color += dynamicRim * fresnel * 0.55;
  color += vec3(0.4, 0.6, 0.9) * outerRim * 0.35;

  // Gentle specular highlight
  color += vec3(0.6, 0.75, 0.95) * spec * 0.25;

  // Deepen center facing camera so typography has absolute maximum contrast
  float centerFacing = max(dot(viewDir, normal), 0.0);
  color *= (1.0 - pow(centerFacing, 1.3) * 0.65);

  // Subtle breathing
  float pulse = sin(uTime * 0.5) * 0.03 + 0.97;
  color *= pulse;

  // Reduced, ethereal opacity (sphere stays subtly in background)
  float alpha = smoothstep(-0.2, 0.8, fresnel) * 0.45 + 0.15;

  gl_FragColor = vec4(color, alpha);
}
`;

// --- Shimmer Starfield Vertex Shader (Interactive Mouse Physics & Twinkle) ---
const starVertexShader = `
uniform float uTime;
uniform vec2 uMouse;

attribute float aSize;
attribute float aTwinkleSpeed;
attribute float aTwinklePhase;
attribute vec3 aColor;

varying vec3 vColor;
varying float vTwinkle;

void main() {
  vColor = aColor;

  vec3 pos = position;

  // Mouse repulsion interaction in 3D
  vec3 mouse3D = vec3(uMouse.x * 4.8, uMouse.y * 3.6, 0.5);
  float dist = distance(pos.xy, mouse3D.xy);
  float radius = 2.4;
  if (dist < radius) {
    float force = (1.0 - dist / radius);
    vec2 dir = normalize(pos.xy - mouse3D.xy + vec2(0.0001));
    pos.xy += dir * force * 0.65;
    pos.z += force * 0.4;
  }

  // Sparkling twinkle modulation
  float twinkle = sin(uTime * aTwinkleSpeed + aTwinklePhase) * 0.45 + 0.55;
  vTwinkle = twinkle;

  vec4 mvPosition = viewMatrix * modelMatrix * vec4(pos, 1.0);
  gl_PointSize = aSize * (twinkle * 0.7 + 0.6) * (180.0 / -mvPosition.z);
  gl_Position = projectionMatrix * mvPosition;
}
`;

// --- Shimmer Starfield Fragment Shader (Bright Luminous Points) ---
const starFragmentShader = `
uniform sampler2D uTexture;
varying vec3 vColor;
varying float vTwinkle;

void main() {
  vec2 uv = gl_PointCoord;
  float dist = distance(uv, vec2(0.5));
  if (dist > 0.5) discard;

  // Bright incandescent center
  float core = 1.0 - smoothstep(0.0, 0.25, dist);
  float halo = 1.0 - smoothstep(0.0, 0.5, dist);

  vec3 starColor = mix(vColor, vec3(1.0, 1.0, 1.0), core * 0.85);
  float alpha = (core * 0.95 + halo * 0.6) * vTwinkle;

  gl_FragColor = vec4(starColor, alpha);
}
`;

export default function HeroBackground() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const isMobile = window.innerWidth < 768;

    // 1. Scene & Fog
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030305, 0.05);

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.5);

    // 2. High-Performance WebGL Renderer
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
    } catch (e) {
      console.warn("WebGL initialization failed:", e);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.0 : 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x030305, 0.0);

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 3. Central 3D Fluid Sculpture (Subdued, Dark Obsidian, Lower Brightness)
    // 64x64 is silky smooth and extremely fast for trackpad scrolling
    const segments = isMobile ? 44 : 64;
    const fluidGeometry = new THREE.SphereGeometry(2.15, segments, segments);

    const fluidMaterial = new THREE.ShaderMaterial({
      vertexShader: fluidVertexShader,
      fragmentShader: fluidFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uScroll: { value: 0 },
        uColorBase: { value: new THREE.Color(0x02040a) },     // Deep midnight obsidian
        uColorIndigo: { value: new THREE.Color(0x0e1328) },   // Subdued dark indigo
        uColorElectric: { value: new THREE.Color(0x1d4ed8) }, // Subdued electric navy
        uColorViolet: { value: new THREE.Color(0x3b1d6b) },   // Deep subdued violet
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      side: THREE.DoubleSide,
    });

    const fluidMesh = new THREE.Mesh(fluidGeometry, fluidMaterial);
    mainGroup.add(fluidMesh);

    // 4. Bright, Interactive Shimmering Stars (User Request)
    const starCount = isMobile ? 500 : 1100;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    const starTwinkleSpeeds = new Float32Array(starCount);
    const starTwinklePhases = new Float32Array(starCount);

    // Bright star palette: pure white, brilliant cyan, electric blue, soft radiant violet
    const palette = [
      new THREE.Color(0xffffff), // Pure bright white
      new THREE.Color(0xe0f2fe), // Bright ice white
      new THREE.Color(0x38bdf8), // Bright electric blue
      new THREE.Color(0x818cf8), // Radiant indigo
      new THREE.Color(0xc084fc), // Radiant violet
    ];

    for (let i = 0; i < starCount; i++) {
      // Volumetric distribution surrounding the sphere and extending across the screen
      const radius = 2.4 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.95;

      starPositions[i * 3] = radius * Math.cos(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = radius * Math.sin(phi) + (Math.random() - 0.5) * 1.2;
      starPositions[i * 3 + 2] = radius * Math.cos(phi) * Math.sin(theta);

      const color = palette[Math.floor(Math.random() * palette.length)];
      starColors[i * 3] = color.r;
      starColors[i * 3 + 1] = color.g;
      starColors[i * 3 + 2] = color.b;

      // Larger, more luminous stars
      starSizes[i] = Math.random() * 0.16 + 0.12;
      starTwinkleSpeeds[i] = Math.random() * 3.5 + 1.5;
      starTwinklePhases[i] = Math.random() * Math.PI * 2;
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute("aColor", new THREE.BufferAttribute(starColors, 3));
    starGeometry.setAttribute("aSize", new THREE.BufferAttribute(starSizes, 1));
    starGeometry.setAttribute("aTwinkleSpeed", new THREE.BufferAttribute(starTwinkleSpeeds, 1));
    starGeometry.setAttribute("aTwinklePhase", new THREE.BufferAttribute(starTwinklePhases, 1));

    const starMaterial = new THREE.ShaderMaterial({
      vertexShader: starVertexShader,
      fragmentShader: starFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const starField = new THREE.Points(starGeometry, starMaterial);
    mainGroup.add(starField);

    // 5. Smooth Mouse & Scroll Tracking
    const mouse = {
      targetX: 0,
      targetY: 0,
      currentX: 0,
      currentY: 0,
    };

    const scroll = {
      target: 0,
      current: 0,
    };

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = Math.max(-1, Math.min(1, x));
      mouse.targetY = Math.max(-1, Math.min(1, y));
    };

    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const heroHeight = container.clientHeight || window.innerHeight;
      const progress = Math.min(Math.max(scrollY / heroHeight, 0), 1.5);
      scroll.target = progress;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    // 6. Resize Handler
    const handleResize = () => {
      if (!container || !renderer) return;
      const width = container.clientWidth;
      const height = container.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.0 : 1.5));
    };

    window.addEventListener("resize", handleResize);

    // 7. Visibility Observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // 8. Render Loop
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);

      if (!isVisibleRef.current) return;

      const elapsedTime = clock.getElapsedTime();

      // Smooth inertia
      mouse.currentX += (mouse.targetX - mouse.currentX) * 0.045;
      mouse.currentY += (mouse.targetY - mouse.currentY) * 0.045;
      scroll.current += (scroll.target - scroll.current) * 0.06;

      // Update uniforms
      fluidMaterial.uniforms.uTime.value = elapsedTime;
      fluidMaterial.uniforms.uMouse.value.set(mouse.currentX, mouse.currentY);
      fluidMaterial.uniforms.uScroll.value = scroll.current;

      starMaterial.uniforms.uTime.value = elapsedTime;
      starMaterial.uniforms.uMouse.value.set(mouse.currentX, mouse.currentY);

      // Organic rotation & cursor tracking
      const baseRotationY = elapsedTime * 0.038;
      const baseRotationX = Math.sin(elapsedTime * 0.025) * 0.1;

      mainGroup.rotation.y = baseRotationY + mouse.currentX * 0.32;
      mainGroup.rotation.x = baseRotationX - mouse.currentY * 0.22 + scroll.current * 0.5;
      mainGroup.rotation.z = Math.sin(elapsedTime * 0.02) * 0.06;

      // Scroll transition
      mainGroup.position.z = -scroll.current * 3.0;
      mainGroup.position.y = -scroll.current * 0.85;

      // Subtle starfield orbit
      starField.rotation.y = -elapsedTime * 0.02 - mouse.currentX * 0.12;
      starField.rotation.x = Math.cos(elapsedTime * 0.018) * 0.06;

      // Camera parallax
      camera.position.x = mouse.currentX * 0.3;
      camera.position.y = mouse.currentY * 0.2 - scroll.current * 0.35;
      camera.lookAt(0, -scroll.current * 0.35, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();

      fluidGeometry.dispose();
      fluidMaterial.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Three.js Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover block absolute inset-0 pointer-events-none"
      />

      {/* Subtle radial vignette that keeps the hero center clear and dark */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(3, 3, 5, 0.1) 0%, rgba(3, 3, 5, 0.6) 75%, #030305 100%)",
        }}
      />

      {/* Top and bottom blend gradients */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-36 pointer-events-none bg-gradient-to-t from-[#030305] via-[#030305]/80 to-transparent"
      />
      <div 
        className="absolute top-0 left-0 right-0 h-28 pointer-events-none bg-gradient-to-b from-[#030305] via-[#030305]/60 to-transparent"
      />
    </div>
  );
}
