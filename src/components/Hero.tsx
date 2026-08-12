import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import './Hero.css';

export const Hero: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    // 1. WebGL Availability Check
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
        return;
      }
    } catch {
      setHasWebGL(false);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    // 2. Setup Three.js Scene
    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group to hold all objects for rotation & mouse parallax
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Check light theme state
    const isLight = document.body.classList.contains('light');

    // 3. Create Custom Dynamic Canvas Textures
    const createTerminalTexture = (lightMode: boolean) => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 384;
      const ctx = canvas.getContext('2d');
      if (!ctx) return new THREE.Texture();

      ctx.fillStyle = lightMode ? 'rgba(241, 245, 249, 0.95)' : 'rgba(16, 20, 36, 0.92)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = lightMode ? '#3b82f6' : '#06b6d4';
      ctx.lineWidth = 4;
      ctx.strokeRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = lightMode ? '#cbd5e1' : '#1e293b';
      ctx.fillRect(0, 0, canvas.width, 40);
      ctx.strokeRect(0, 0, canvas.width, 40);

      // Window controls
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(20, 20, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.arc(40, 20, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#10b981';
      ctx.beginPath(); ctx.arc(60, 20, 6, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = lightMode ? '#475569' : '#9ca3af';
      ctx.font = '14px monospace';
      ctx.fillText('jana_akhil_workspace.java', 85, 25);

      // Code drawing
      ctx.font = '16px monospace';
      const textColor = lightMode ? '#0f172a' : '#f3f4f6';
      const keywordColor = '#3b82f6';
      const stringColor = '#10b981';
      const commentColor = '#6b7280';

      let y = 80;
      const writeLine = (textParts: { text: string; color: string }[]) => {
        let x = 30;
        textParts.forEach((p) => {
          ctx.fillStyle = p.color;
          ctx.fillText(p.text, x, y);
          x += ctx.measureText(p.text).width;
        });
        y += 24;
      };

      writeLine([{ text: '// Java Class Definition', color: commentColor }]);
      writeLine([
        { text: 'class ', color: keywordColor },
        { text: 'Developer {', color: textColor },
      ]);
      writeLine([
        { text: '    String ', color: keywordColor },
        { text: 'name = ', color: textColor },
        { text: '"Jana Akhil";', color: stringColor },
      ]);
      writeLine([
        { text: '    String ', color: keywordColor },
        { text: 'role = ', color: textColor },
        { text: '"Java Developer";', color: stringColor },
      ]);
      writeLine([{ text: '}', color: textColor }]);

      y += 24;

      writeLine([{ text: '# Python AI Function', color: commentColor }]);
      writeLine([
        { text: 'def ', color: keywordColor },
        { text: 'build_ai_project():', color: textColor },
      ]);
      writeLine([
        { text: '    return ', color: keywordColor },
        { text: '"AI + ML + Data"', color: stringColor },
      ]);

      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    };

    const createTechTexture = (name: string, lightMode: boolean) => {
      const canvas = document.createElement('canvas');
      canvas.width = 160;
      canvas.height = 48;
      const ctx = canvas.getContext('2d');
      if (!ctx) return new THREE.Texture();

      ctx.fillStyle = lightMode ? 'rgba(255, 255, 255, 0.95)' : 'rgba(23, 29, 52, 0.9)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.strokeStyle = lightMode ? '#3b82f6' : '#06b6d4';
      ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = lightMode ? '#0f172a' : '#f3f4f6';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(name, canvas.width / 2, canvas.height / 2);

      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    };

    const createDbTexture = (lightMode: boolean) => {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (!ctx) return new THREE.Texture();

      ctx.fillStyle = lightMode ? 'rgba(226, 232, 240, 1)' : 'rgba(23, 29, 52, 1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = lightMode ? '#3b82f6' : '#06b6d4';
      ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = lightMode ? '#3b82f6' : '#06b6d4';
      ctx.font = 'bold 15px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SQLite', canvas.width / 2, canvas.height / 2);

      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    };

    // 4. Create Main Workspace Terminal Panel
    const terminalGeo = new THREE.BoxGeometry(2.4, 1.8, 0.08);
    const terminalMat = new THREE.MeshPhysicalMaterial({
      map: createTerminalTexture(isLight),
      transparent: true,
      opacity: 0.95,
      roughness: 0.1,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const terminalMesh = new THREE.Mesh(terminalGeo, terminalMat);
    terminalMesh.position.set(-0.3, 0.2, 0);
    mainGroup.add(terminalMesh);

    // Glowing border for workspace
    const edgeGeo = new THREE.EdgesGeometry(terminalGeo);
    const edgeMat = new THREE.LineBasicMaterial({
      color: isLight ? 0x2563eb : 0x06b6d4,
      linewidth: 2,
    });
    const terminalOutline = new THREE.LineSegments(edgeGeo, edgeMat);
    terminalOutline.position.copy(terminalMesh.position);
    mainGroup.add(terminalOutline);

    // 5. Create SQLite Cylinder
    const dbGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.7, 32);
    const dbMat = new THREE.MeshPhysicalMaterial({
      map: createDbTexture(isLight),
      roughness: 0.2,
      metalness: 0.3,
      transparent: true,
      opacity: 0.9,
    });
    const dbMesh = new THREE.Mesh(dbGeo, dbMat);
    dbMesh.position.set(1.5, -1.2, 0.5);
    mainGroup.add(dbMesh);

    const dbEdgeGeo = new THREE.EdgesGeometry(dbGeo);
    const dbEdgeMat = new THREE.LineBasicMaterial({
      color: isLight ? 0x3b82f6 : 0x06b6d4,
    });
    const dbOutline = new THREE.LineSegments(dbEdgeGeo, dbEdgeMat);
    dbOutline.position.copy(dbMesh.position);
    mainGroup.add(dbOutline);

    // 6. Create Orbiting Tech Cards
    const techs = ['Java', 'Python', 'AI / ML', 'Streamlit', 'TensorFlow', 'OpenCV'];
    const orbitCards: { mesh: THREE.Mesh; angle: number; speed: number; radius: number; yPos: number }[] = [];
    const cardGeo = new THREE.BoxGeometry(0.85, 0.3, 0.03);

    techs.forEach((name, idx) => {
      const cardMat = new THREE.MeshPhysicalMaterial({
        map: createTechTexture(name, isLight),
        transparent: true,
        opacity: 0.9,
        roughness: 0.1,
        metalness: 0.1,
      });
      const cardMesh = new THREE.Mesh(cardGeo, cardMat);
      
      const angle = (idx / techs.length) * Math.PI * 2;
      const radius = 2.4 + Math.random() * 0.4;
      const yPos = -0.8 + (idx % 3) * 0.8;
      
      cardMesh.position.set(
        Math.cos(angle) * radius,
        yPos,
        Math.sin(angle) * radius
      );
      
      mainGroup.add(cardMesh);
      orbitCards.push({
        mesh: cardMesh,
        angle,
        speed: 0.003 + Math.random() * 0.002,
        radius,
        yPos
      });
    });

    // 7. Create AI Neural Network (Right Side background coordinates)
    const nodesGroup = new THREE.Group();
    mainGroup.add(nodesGroup);

    const nodesCount = 12;
    const nodeGeo = new THREE.SphereGeometry(0.06, 16, 16);
    const nodeMat = new THREE.MeshBasicMaterial({ color: isLight ? 0x2563eb : 0x06b6d4 });
    const nodesList: THREE.Vector3[] = [];

    // Create random neural points on the right & upper area
    for (let i = 0; i < nodesCount; i++) {
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      const x = 0.5 + Math.random() * 1.8;
      const y = 0.2 + Math.random() * 1.5;
      const z = -0.5 - Math.random() * 1.0;
      nodeMesh.position.set(x, y, z);
      nodesGroup.add(nodeMesh);
      nodesList.push(new THREE.Vector3(x, y, z));
    }

    // Connect neural network lines
    const lineMat = new THREE.LineBasicMaterial({
      color: isLight ? 0x93c5fd : 0x0891b2,
      transparent: true,
      opacity: 0.25,
    });

    for (let i = 0; i < nodesCount; i++) {
      for (let j = i + 1; j < nodesCount; j++) {
        const dist = nodesList[i].distanceTo(nodesList[j]);
        if (dist < 1.4) {
          const points = [nodesList[i], nodesList[j]];
          const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
          const line = new THREE.Line(lineGeo, lineMat);
          nodesGroup.add(line);
        }
      }
    }

    // 8. Create AI Data Flow Particles
    const flowPoints = [
      terminalMesh.position, // Code (Source)
      nodesList[3] || new THREE.Vector3(1, 1, -0.5), // AI Node
      nodesList[7] || new THREE.Vector3(1.8, 0.5, -0.8), // AI Node 2
      dbMesh.position, // Database
    ];

    const particleGeo = new THREE.SphereGeometry(0.05, 8, 8);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0x10b981, // Teal flow color
    });
    
    const flowParticlesCount = 4;
    const flowParticles: { mesh: THREE.Mesh; step: number; progress: number; speed: number }[] = [];

    for (let i = 0; i < flowParticlesCount; i++) {
      const pMesh = new THREE.Mesh(particleGeo, particleMat);
      mainGroup.add(pMesh);
      flowParticles.push({
        mesh: pMesh,
        step: i % (flowPoints.length - 1),
        progress: Math.random(),
        speed: 0.004 + Math.random() * 0.003
      });
    }

    // 9. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, isLight ? 1.4 : 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x06b6d4, isLight ? 1.0 : 1.8);
    dirLight.position.set(-2, 4, 3);
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0x3b82f6, isLight ? 1.2 : 2.5, 10);
    pointLight.position.set(0.5, 0, 2);
    scene.add(pointLight);

    // 10. Mouse interaction tracking & Parallax
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      const halfWidth = window.innerWidth / 2;
      const halfHeight = window.innerHeight / 2;
      mouse.targetX = (e.clientX - halfWidth) / halfWidth;
      mouse.targetY = (e.clientY - halfHeight) / halfHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 11. Responsive resize handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 12. Animation Loop
    let clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      // Soft Floating terminal motion
      terminalMesh.position.y = 0.2 + Math.sin(elapsed * 1.5) * 0.12;
      terminalOutline.position.y = terminalMesh.position.y;

      // SQLite float motion
      dbMesh.position.y = -1.2 + Math.cos(elapsed * 1.2) * 0.08;
      dbOutline.position.y = dbMesh.position.y;
      dbMesh.rotation.y += 0.005;
      dbOutline.rotation.y = dbMesh.rotation.y;

      // Orbit tech cards
      orbitCards.forEach((card) => {
        card.angle += card.speed;
        card.mesh.position.x = Math.cos(card.angle) * card.radius;
        card.mesh.position.z = Math.sin(card.angle) * card.radius;
        // Make card look slightly towards camera
        card.mesh.rotation.y = -card.angle + Math.PI / 2;
      });

      // Animate flow particles
      flowParticles.forEach((part) => {
        part.progress += part.speed;
        if (part.progress >= 1.0) {
          part.progress = 0;
          part.step = (part.step + 1) % (flowPoints.length - 1);
        }

        const start = flowPoints[part.step];
        const end = flowPoints[part.step + 1];

        // Linear interpolation
        part.mesh.position.lerpVectors(start, end, part.progress);
        
        // Add a small sinus wave shift to make it look organic
        part.mesh.position.y += Math.sin(part.progress * Math.PI) * 0.15;
      });

      // Mouse Parallax Lerping
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      mainGroup.rotation.y = mouse.x * 0.22;
      mainGroup.rotation.x = mouse.y * 0.15;

      renderer.render(scene, camera);
    };

    animate();

    // 13. Component cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      // Dispose resources
      scene.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        
        if (obj.geometry) obj.geometry.dispose();

        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, []);

  return (
    <section id="home" className="hero-section" role="region" aria-label="Hero Section">
      <div className="hero-glow" aria-hidden="true" />
      
      <div className="container hero-container">
        <div className="hero-grid-wrapper">
          
          {/* LEFT CONTENT AREA */}
          <div className="hero-content">

            
            <h1 className="hero-title">
              JANA AKHIL
            </h1>
            <h2 className="text-gradient" style={{ fontSize: '1.8rem', fontWeight: '600', marginBottom: '8px', fontFamily: 'var(--font-sans)' }}>
              Aspiring Java Developer
            </h2>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '500', color: 'var(--text-muted)', marginBottom: '24px' }}>
              B.Tech, Computer Science and Engineering
            </h3>
            
            <p className="hero-desc">
              Computer Science undergraduate with a strong foundation in Java and Python, with hands-on experience building AI-powered applications and websites.
            </p>
            
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                VIEW PROJECTS
              </a>
              <a
                href="/Jana_Akhil_Resume.pdf"
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
                download="Jana_Akhil_Resume.pdf"
              >
                DOWNLOAD RESUME
              </a>
              <a href="#contact" className="btn btn-outline-primary">
                CONTACT ME
              </a>
            </div>
            
            <div className="hero-stack">
              <span className="hero-stack-title">Core Skills:</span>
              <div className="hero-stack-tags">
                <span className="tech-tag">Java</span>
                <span className="tech-tag">Python</span>
                <span className="tech-tag">HTML</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">TensorFlow</span>
                <span className="tech-tag">CNN</span>
                <span className="tech-tag">Streamlit</span>
                <span className="tech-tag">SQLite</span>
              </div>
            </div>
          </div>
          
          {/* RIGHT 3D SCENE AREA */}
          <div className="hero-visual-3d">
            {hasWebGL ? (
              <div ref={mountRef} className="three-canvas" aria-label="Interactive 3D Developer Workspace Scene" />
            ) : (
              // Glassmorphism Premium CSS Fallback
              <div className="fallback-visualizer" aria-label="3D Developer Workspace Fallback Graphic">
                <div className="card-glass fallback-workspace-card">
                  <div className="fallback-code-header">
                    <span className="fallback-dot fallback-dot-red" />
                    <span className="fallback-dot fallback-dot-yellow" />
                    <span className="fallback-dot fallback-dot-green" />
                    <span className="fallback-code-title">jana_akhil_workspace.java</span>
                  </div>
                  
                  <div className="fallback-code-body">
                    <span style={{ color: '#3b82f6' }}>class</span> Developer &#123;<br />
                    &nbsp;&nbsp;<span style={{ color: '#3b82f6' }}>String</span> name = <span style={{ color: '#10b981' }}>"Jana Akhil"</span>;<br />
                    &nbsp;&nbsp;<span style={{ color: '#3b82f6' }}>String</span> role = <span style={{ color: '#10b981' }}>"Java Developer"</span>;<br />
                    &#125;<br /><br />
                    <span style={{ color: '#6b7280' }}># Python AI</span><br />
                    <span style={{ color: '#3b82f6' }}>def</span> build_ai_project():<br />
                    &nbsp;&nbsp;<span style={{ color: '#3b82f6' }}>return</span> <span style={{ color: '#10b981' }}>"AI + ML"</span>
                  </div>
                </div>
              </div>
            )}
          </div>
          
        </div>
      </div>
    </section>
  );
};
export default Hero;
