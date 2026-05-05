import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import portraitUrl from '../assets/rajdip-portrait.jpeg';
import { profile, stats } from '../data.js';

function createMaskTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const gradient = ctx.createRadialGradient(512, 460, 60, 512, 512, 440);
  gradient.addColorStop(0, 'rgba(255, 88, 100, 0.92)');
  gradient.addColorStop(0.45, 'rgba(255, 34, 56, 0.68)');
  gradient.addColorStop(1, 'rgba(255, 34, 56, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.translate(512, 520);
  ctx.strokeStyle = 'rgba(255, 88, 110, 0.95)';
  ctx.lineWidth = 20;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.moveTo(-250, -210);
  ctx.bezierCurveTo(-320, -95, -300, 60, -208, 206);
  ctx.bezierCurveTo(-136, 316, -48, 370, 0, 388);
  ctx.bezierCurveTo(48, 370, 136, 316, 208, 206);
  ctx.bezierCurveTo(300, 60, 320, -95, 250, -210);
  ctx.bezierCurveTo(180, -332, 88, -396, 0, -404);
  ctx.bezierCurveTo(-88, -396, -180, -332, -250, -210);
  ctx.stroke();

  const webCurve = (a, b, c, d, e, f) => {
    ctx.beginPath();
    ctx.moveTo(a, b);
    ctx.quadraticCurveTo(c, d, e, f);
    ctx.stroke();
  };

  ctx.lineWidth = 10;
  webCurve(0, -360, 0, -60, 0, 260);
  webCurve(-178, -150, 0, -58, 178, -150);
  webCurve(-214, -40, 0, 22, 214, -40);
  webCurve(-204, 96, 0, 132, 204, 96);
  webCurve(-150, 230, 0, 282, 150, 230);
  webCurve(-204, -232, -136, -112, -92, 6);
  webCurve(204, -232, 136, -112, 92, 6);
  webCurve(-210, -118, -124, -10, -66, 120);
  webCurve(210, -118, 124, -10, 66, 120);

  ctx.fillStyle = 'rgba(5, 10, 18, 0.96)';
  ctx.beginPath();
  ctx.moveTo(-200, -70);
  ctx.quadraticCurveTo(-100, -182, 0, -116);
  ctx.quadraticCurveTo(-36, 14, -164, 50);
  ctx.quadraticCurveTo(-228, 0, -200, -70);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(200, -70);
  ctx.quadraticCurveTo(100, -182, 0, -116);
  ctx.quadraticCurveTo(36, 14, 164, 50);
  ctx.quadraticCurveTo(228, 0, 200, -70);
  ctx.fill();
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function HeroCanvas() {
  const mountRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const layout = useRef({ x: 1.75, y: -0.04, z: 0.45, scale: 1.04 });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const root = new THREE.Group();
    scene.add(root);
    const hologramGroup = new THREE.Group();
    scene.add(hologramGroup);

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    const key = new THREE.PointLight(0xff2f45, 5.2, 14);
    key.position.set(-2.8, 1.7, 3.4);
    const fill = new THREE.PointLight(0x4f8cff, 1.8, 11);
    fill.position.set(2.8, -1.2, 2.6);
    const hologlow = new THREE.PointLight(0xff2740, 3.4, 10);
    hologlow.position.set(-1.55, 0.2, 2.2);
    scene.add(ambient, key, fill, hologlow);

    const portraitGroup = new THREE.Group();
    portraitGroup.rotation.y = -0.18;
    root.add(portraitGroup);

    const applyLayout = () => {
      const width = mount.clientWidth;
      if (width < 620) {
        layout.current = { x: 1.44, y: -0.46, z: 0.12, scale: 0.78 };
      } else if (width < 980) {
        layout.current = { x: 1.56, y: -0.26, z: 0.24, scale: 0.9 };
      } else {
        layout.current = { x: 1.75, y: -0.04, z: 0.45, scale: 1.04 };
      }
      portraitGroup.position.set(layout.current.x, layout.current.y, layout.current.z);
      portraitGroup.scale.setScalar(layout.current.scale);
    };
    applyLayout();

    const maskTexture = createMaskTexture();
    const maskPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.75, 2.75),
      new THREE.MeshBasicMaterial({
        map: maskTexture,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    hologramGroup.add(maskPlane);

    const halo = new THREE.Mesh(
      new THREE.RingGeometry(1.52, 1.61, 128),
      new THREE.MeshBasicMaterial({
        color: 0xff2740,
        transparent: true,
        opacity: 0.75,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      }),
    );
    halo.rotation.x = Math.PI / 2;
    halo.rotation.z = 0.4;
    hologramGroup.add(halo);

    const hologramLines = [];
    for (let i = 0; i < 25; i += 1) {
      const y = 1.05 - i * 0.09;
      hologramLines.push(-1.02, y, 0, 1.02, y, 0);
    }
    const hologramLineGeometry = new THREE.BufferGeometry();
    hologramLineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(hologramLines, 3));
    const hologramLineMaterial = new THREE.LineBasicMaterial({
      color: 0x88c7ff,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
    });
    const hologramScanLines = new THREE.LineSegments(hologramLineGeometry, hologramLineMaterial);
    hologramScanLines.position.z = 0.02;
    hologramGroup.add(hologramScanLines);

    hologramGroup.position.set(-1.3, 0.14, 0.9);
    hologramGroup.rotation.y = 0.28;
    hologramGroup.rotation.x = -0.06;

    const frameGeometry = new THREE.BoxGeometry(2.25, 3.02, 0.08);
    const frameMaterial = new THREE.MeshStandardMaterial({
      color: 0x09090d,
      metalness: 0.55,
      roughness: 0.32,
      emissive: 0x37040a,
      emissiveIntensity: 0.5,
    });
    const frame = new THREE.Mesh(frameGeometry, frameMaterial);
    frame.position.z = -0.08;
    portraitGroup.add(frame);

    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(portraitUrl, () => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    });

    const photoGeometry = new THREE.PlaneGeometry(2.06, 2.82, 32, 32);
    const photoMaterial = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.55,
      metalness: 0.03,
    });
    const photo = new THREE.Mesh(photoGeometry, photoMaterial);
    photo.position.z = 0.02;
    portraitGroup.add(photo);

    const ringGeometry = new THREE.TorusGeometry(1.68, 0.007, 8, 160);
    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xff2440, transparent: true, opacity: 0.9 });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.scale.y = 1.36;
    ring.position.z = -0.02;
    portraitGroup.add(ring);

    const linePositions = [];
    const pointPositions = [];
    const nodes = [];
    for (let i = 0; i < 56; i += 1) {
      const angle = (i / 56) * Math.PI * 2;
      const radius = 1.45 + Math.sin(i * 1.73) * 0.38;
      const z = -1.8 + Math.cos(i * 0.41) * 0.9;
      const x = Math.cos(angle) * radius - 1.35;
      const y = Math.sin(angle) * radius * 0.72;
      nodes.push(new THREE.Vector3(x, y, z));
      pointPositions.push(x, y, z);
    }

    for (let i = 0; i < nodes.length; i += 1) {
      const current = nodes[i];
      const next = nodes[(i + 1) % nodes.length];
      const cross = nodes[(i + 9) % nodes.length];
      linePositions.push(current.x, current.y, current.z, next.x, next.y, next.z);
      if (i % 3 === 0) {
        linePositions.push(current.x, current.y, current.z, cross.x, cross.y, cross.z);
      }
    }

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0xff3048, transparent: true, opacity: 0.38 });
    const webLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    root.add(webLines);

    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute('position', new THREE.Float32BufferAttribute(pointPositions, 3));
    const pointMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.026, transparent: true, opacity: 0.72 });
    const points = new THREE.Points(pointGeometry, pointMaterial);
    root.add(points);

    const onMouseMove = (event) => {
      const rect = mount.getBoundingClientRect();
      mouse.current.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.current.y = -(((event.clientY - rect.top) / rect.height - 0.5) * 2);
    };

    const onResize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      applyLayout();
    };

    mount.addEventListener('mousemove', onMouseMove);
    window.addEventListener('resize', onResize);

    const intro = gsap.timeline();
    intro.fromTo(portraitGroup.position, { y: layout.current.y - 0.5, z: layout.current.z - 1.1 }, { y: layout.current.y, z: layout.current.z, duration: 1.35, ease: 'power3.out' });
    intro.fromTo(portraitGroup.scale, { x: layout.current.scale * 0.82, y: layout.current.scale * 0.82, z: layout.current.scale * 0.82 }, { x: layout.current.scale, y: layout.current.scale, z: layout.current.scale, duration: 1.35, ease: 'power3.out' }, 0);
    intro.fromTo([webLines.material, points.material], { opacity: 0 }, { opacity: 0.42, duration: 1.2, ease: 'power2.out' }, 0.25);

    let frameId = 0;
    const clock = new THREE.Clock();
    const render = () => {
      const elapsed = clock.getElapsedTime();
      root.rotation.y += (mouse.current.x * 0.12 - root.rotation.y) * 0.035;
      root.rotation.x += (mouse.current.y * 0.07 - root.rotation.x) * 0.035;
      hologramGroup.rotation.y += ((mouse.current.x * 0.28) + 0.28 - hologramGroup.rotation.y) * 0.032;
      hologramGroup.rotation.x += ((mouse.current.y * 0.08) - 0.04 - hologramGroup.rotation.x) * 0.028;
      hologramGroup.position.y = 0.14 + Math.sin(elapsed * 1.8) * 0.08;
      hologramGroup.position.x = -1.3 + Math.cos(elapsed * 0.9) * 0.08;
      maskPlane.material.opacity = 0.8 + Math.sin(elapsed * 3.1) * 0.1;
      halo.rotation.z = elapsed * 0.3;
      hologramScanLines.position.y = Math.sin(elapsed * 1.4) * 0.06;
      portraitGroup.position.x += (layout.current.x - portraitGroup.position.x) * 0.04;
      portraitGroup.position.y = layout.current.y + Math.sin(elapsed * 0.9) * 0.045;
      portraitGroup.position.z += (layout.current.z - portraitGroup.position.z) * 0.04;
      portraitGroup.scale.x += (layout.current.scale - portraitGroup.scale.x) * 0.04;
      portraitGroup.scale.y = portraitGroup.scale.x;
      portraitGroup.scale.z = portraitGroup.scale.x;
      ring.rotation.z = elapsed * 0.18;
      webLines.rotation.z = Math.sin(elapsed * 0.2) * 0.08;
      points.rotation.z = webLines.rotation.z;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(frameId);
      intro.kill();
      mount.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      mount.removeChild(renderer.domElement);
      texture.dispose();
      maskTexture.dispose();
      photoGeometry.dispose();
      frameGeometry.dispose();
      ringGeometry.dispose();
      lineGeometry.dispose();
      pointGeometry.dispose();
      hologramLineGeometry.dispose();
      photoMaterial.dispose();
      frameMaterial.dispose();
      ringMaterial.dispose();
      lineMaterial.dispose();
      pointMaterial.dispose();
      maskPlane.material.dispose();
      halo.geometry.dispose();
      halo.material.dispose();
      hologramLineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <div className="hero-canvas" ref={mountRef} aria-hidden="true" />;
}

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <HeroCanvas />
      <div className="hero-web" aria-hidden="true" />
      <div className="hero-copy">
        <h1>
          Rajdip De Sarkar
          <span>{profile.title}</span>
        </h1>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a href="#work" className="primary-link">View Work</a>
          <a href={`mailto:${profile.email}`} className="secondary-link">Email Me</a>
        </div>
      </div>
      <div className="hero-stats" aria-label="Portfolio highlights">
        {stats.map((stat) => (
          <div key={stat.value}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
