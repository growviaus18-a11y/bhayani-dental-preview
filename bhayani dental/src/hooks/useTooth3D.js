// useTooth3D.js – Three.js tooth scene (performance-optimised)
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useTooth3D(canvasRef) {
    const sceneRef = useRef(null);

    useEffect(() => {
        if (!canvasRef.current) return;
        // Skip on mobile – saves battery & CPU entirely
        if (window.innerWidth < 900) return;

        const canvas = canvasRef.current;

        // ── Renderer ──
        // Capped at 1.5 (was 2) – biggest single GPU gain on HiDPI screens
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.3;
        renderer.powerPreference = 'high-performance';

        // ── Scene & Camera ──
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 0, 5.5);

        // ── Lighting ──
        scene.add(new THREE.AmbientLight(0x112233, 3));

        const keyLight = new THREE.DirectionalLight(0xffffff, 4);
        keyLight.position.set(3, 6, 4);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0x0fb9b1, 2.5);
        rimLight.position.set(-4, 2, -3);
        scene.add(rimLight);

        const cyanGlow = new THREE.PointLight(0x0fb9b1, 2, 10);
        cyanGlow.position.set(-2, 3, 3);
        scene.add(cyanGlow);

        const goldLight = new THREE.PointLight(0xc6a75e, 0, 8);
        goldLight.position.set(2, -1, 2);
        scene.add(goldLight);

        scene.add(new THREE.PointLight(0x224466, 1.5, 10)).position.set(0, -3, 2);

        // ── Build Tooth ──  (reduced segments: was 128→48, 32→20, 64→32)
        const toothGroup = new THREE.Group();

        const crownMat = new THREE.MeshStandardMaterial({
            color: 0xf0ece5, roughness: 0.07, metalness: 0.04, envMapIntensity: 1.5,
        });

        const crownGeo = new THREE.SphereGeometry(0.72, 48, 48); // was 128,128
        crownGeo.applyMatrix4(new THREE.Matrix4().makeScale(1, 0.82, 0.88));
        const crown = new THREE.Mesh(crownGeo, crownMat);
        crown.position.y = 0.38;
        toothGroup.add(crown);

        // Cusps (reduced to 20,20)
        const cuspPositions = [
            [0.22, 0.95, 0.28], [-0.22, 0.95, 0.28],
            [0.22, 0.92, -0.18], [-0.22, 0.92, -0.18],
        ];
        cuspPositions.forEach(([x, y, z]) => {
            const cusp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 20), crownMat);
            cusp.position.set(x, y, z);
            toothGroup.add(cusp);
        });

        // Neck & Root (reduced to 32)
        const neckMat = new THREE.MeshStandardMaterial({ color: 0xe8e0d6, roughness: 0.14, metalness: 0.02 });
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.36, 0.32, 32), neckMat);
        neck.position.y = -0.16;
        toothGroup.add(neck);

        const rootMat = new THREE.MeshStandardMaterial({ color: 0xd4ccbf, roughness: 0.22, metalness: 0.01 });
        const root = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.05, 0.78, 32), rootMat);
        root.position.y = -0.7;
        toothGroup.add(root);

        // Highlight (reduced to 20,20)
        const hlMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.0, metalness: 0.0, transparent: true, opacity: 0.65 });
        const highlight = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 20), hlMat);
        highlight.position.set(0.22, 0.72, 0.6);
        toothGroup.add(highlight);

        scene.add(toothGroup);
        toothGroup.position.set(0, 0, 0);

        // ── Implant Screw (reduced: 32→16 sides, 9→7 threads with 16 segs)
        const screwMat = new THREE.MeshStandardMaterial({
            color: 0x88bbdd, roughness: 0.1, metalness: 0.92, transparent: true, opacity: 0,
        });
        const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.04, 0.82, 16), screwMat);
        screw.position.y = -0.7;
        toothGroup.add(screw);
        for (let i = 0; i < 7; i++) {
            const t = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.014, 6, 16), screwMat);
            t.rotation.x = Math.PI / 2;
            t.position.y = -0.35 - i * 0.12;
            toothGroup.add(t);
        }

        // ── Particles – REDUCED counts (was 220+110, now 120+60) ──
        const makeParticles = (count, color, size) => {
            const geo = new THREE.BufferGeometry();
            const pos = new Float32Array(count * 3);
            for (let i = 0; i < count; i++) {
                pos[i * 3] = (Math.random() - 0.5) * 4;
                pos[i * 3 + 1] = (Math.random() - 0.5) * 4;
                pos[i * 3 + 2] = (Math.random() - 0.5) * 2;
            }
            geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            const mat = new THREE.PointsMaterial({
                color, size, transparent: true, opacity: 0.55,
                sizeAttenuation: true, blending: THREE.AdditiveBlending, depthWrite: false,
            });
            const pts = new THREE.Points(geo, mat);
            scene.add(pts);
            return { pts, geo, mat };
        };

        const cyan = makeParticles(120, 0x0fb9b1, 0.028);
        const gold = makeParticles(60, 0xc6a75e, 0.024);
        gold.mat.opacity = 0;

        // ── Clock & RAF with visibility pause ──
        const clock = new THREE.Clock();
        let mouseX = 0, mouseY = 0, tMouseX = 0, tMouseY = 0;
        let rafId;
        let paused = false;

        const onMouse = (e) => {
            tMouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
            tMouseY = (e.clientY / window.innerHeight - 0.5) * -0.35;
        };
        window.addEventListener('mousemove', onMouse, { passive: true });

        // Pause Three.js when tab is hidden – saves GPU immediately
        const onVisibility = () => { paused = document.hidden; };
        document.addEventListener('visibilitychange', onVisibility);

        const animate = () => {
            rafId = requestAnimationFrame(animate);
            if (paused) return;

            const t = clock.getElapsedTime();

            mouseX += (tMouseX - mouseX) * 0.055;
            mouseY += (tMouseY - mouseY) * 0.055;

            toothGroup.position.y += Math.sin(t * 0.9) * 0.0008;
            toothGroup.rotation.y += 0.004;
            toothGroup.rotation.x += (mouseY * 0.35 - toothGroup.rotation.x) * 0.05;
            toothGroup.rotation.z += (mouseX * 0.25 - toothGroup.rotation.z) * 0.05;

            if (screwMat.opacity > 0.1) screw.rotation.y += 0.04;

            // Particle animation – use cached array ref
            const cyanPos = cyan.geo.attributes.position.array;
            for (let i = 0; i < 120; i++) {
                cyanPos[i * 3 + 1] += 0.0015;
                if (cyanPos[i * 3 + 1] > 2.5) cyanPos[i * 3 + 1] = -2.5;
            }
            cyan.geo.attributes.position.needsUpdate = true;

            if (gold.mat.opacity > 0.01) {
                const goldPos = gold.geo.attributes.position.array;
                for (let i = 0; i < 60; i++) {
                    goldPos[i * 3 + 1] += 0.002;
                    goldPos[i * 3] += Math.sin(t * 0.5 + i) * 0.001;
                    if (goldPos[i * 3 + 1] > 2.5) goldPos[i * 3 + 1] = -2.5;
                }
                gold.geo.attributes.position.needsUpdate = true;
            }

            cyanGlow.intensity = 2 + Math.sin(t * 1.3) * 0.6;
            renderer.render(scene, camera);
        };
        animate();

        // ── ScrollTrigger Stage Transitions ──
        ScrollTrigger.create({
            trigger: '#problem', start: 'top 65%', end: 'bottom 35%',
            onEnter: () => {
                gsap.to(toothGroup.position, { x: -1.4, y: 0, duration: 1.2, ease: 'power3.out' });
                gsap.to(crownMat, { roughness: 0.35, duration: 1 });
                gsap.to(crownMat.color, { r: 0.72, g: 0.62, b: 0.54, duration: 1 });
            },
            onLeaveBack: () => {
                gsap.to(toothGroup.position, { x: 0, y: 0, duration: 1.2, ease: 'power3.out' });
                gsap.to(crownMat, { roughness: 0.07, duration: 1 });
                gsap.to(crownMat.color, { r: 0.94, g: 0.93, b: 0.9, duration: 1 });
            },
        });

        ScrollTrigger.create({
            trigger: '#technology', start: 'top 65%', end: 'bottom 35%',
            onEnter: () => {
                gsap.to(toothGroup.position, { x: 0, y: 0, duration: 1.2, ease: 'power3.out' });
                gsap.to(crownMat, { transparent: true, opacity: 0.28, roughness: 0.02, metalness: 0.15, duration: 1 });
                gsap.to(screwMat, { opacity: 0.92, duration: 1.2 });
                gsap.to(goldLight, { intensity: 0, duration: 0.5 });
                gsap.to(rimLight, { intensity: 5, duration: 1 });
                gsap.to(cyan.mat, { opacity: 0.9, duration: 1 });
            },
            onLeaveBack: () => {
                gsap.to(toothGroup.position, { x: -1.4, duration: 1.2, ease: 'power3.out' });
                gsap.to(crownMat, { opacity: 1, roughness: 0.35, metalness: 0.04, duration: 1 });
                gsap.to(screwMat, { opacity: 0, duration: 0.8 });
                gsap.to(rimLight, { intensity: 2.5, duration: 1 });
                gsap.to(cyan.mat, { opacity: 0.55, duration: 1 });
            },
        });

        ScrollTrigger.create({
            trigger: '#transformation', start: 'top 65%', end: 'bottom 35%',
            onEnter: () => {
                gsap.to(toothGroup.position, { x: 1.5, y: 0, duration: 1.2, ease: 'power3.out' });
                gsap.to(crownMat, { opacity: 1, roughness: 0.03, metalness: 0.1, duration: 1.2 });
                gsap.to(crownMat.color, { r: 0.98, g: 0.97, b: 0.95, duration: 1.2 });
                gsap.to(screwMat, { opacity: 0, duration: 0.6 });
                gsap.to(goldLight, { intensity: 3.5, duration: 1.2 });
                gsap.to(gold.mat, { opacity: 0.65, duration: 1.2 });
                gsap.to(cyan.mat, { opacity: 0.3, duration: 0.8 });
                gsap.to(toothGroup.scale, { x: 1.15, y: 1.15, z: 1.15, duration: 1, ease: 'back.out(1.7)' });
            },
            onLeaveBack: () => {
                gsap.to(toothGroup.position, { x: 0, y: 0, duration: 1.2, ease: 'power3.out' });
                gsap.to(crownMat, { opacity: 0.28, roughness: 0.02, metalness: 0.15, duration: 1 });
                gsap.to(screwMat, { opacity: 0.92, duration: 1 });
                gsap.to(goldLight, { intensity: 0, duration: 0.8 });
                gsap.to(gold.mat, { opacity: 0, duration: 0.8 });
                gsap.to(cyan.mat, { opacity: 0.9, duration: 0.8 });
                gsap.to(toothGroup.scale, { x: 1, y: 1, z: 1, duration: 0.8 });
            },
        });

        ScrollTrigger.create({
            trigger: '#testimonials', start: 'top 65%',
            onEnter: () => {
                gsap.to(toothGroup.position, { x: 2.2, y: 1.4, duration: 1.2, ease: 'power3.out' });
                gsap.to(toothGroup.scale, { x: 0.55, y: 0.55, z: 0.55, duration: 1, ease: 'power3.out' });
            },
            onLeaveBack: () => {
                gsap.to(toothGroup.position, { x: 1.5, y: 0, duration: 1.2, ease: 'power3.out' });
                gsap.to(toothGroup.scale, { x: 1.15, y: 1.15, z: 1.15, duration: 1 });
            },
        });

        ScrollTrigger.create({
            trigger: '#cta', start: 'top 65%',
            onEnter: () => {
                gsap.to(toothGroup.position, { x: 0, y: 0, duration: 1.4, ease: 'power3.out' });
                gsap.to(toothGroup.scale, { x: 1.2, y: 1.2, z: 1.2, duration: 1.2, ease: 'back.out(1.7)' });
                gsap.to(crownMat.color, { r: 0.99, g: 0.98, b: 0.96, duration: 1.2 });
                gsap.to(crownMat, { roughness: 0.02, metalness: 0.08, opacity: 1, duration: 1.2 });
                gsap.to(goldLight, { intensity: 5, duration: 1.2 });
                gsap.to(gold.mat, { opacity: 0.8, duration: 1.2 });
                gsap.to(cyan.mat, { opacity: 0.8, duration: 1.2 });
            },
            onLeaveBack: () => {
                gsap.to(toothGroup.position, { x: 2.2, y: 1.4, duration: 1.2, ease: 'power3.out' });
                gsap.to(toothGroup.scale, { x: 0.55, y: 0.55, z: 0.55, duration: 1 });
            },
        });

        // ── Resize ──
        const onResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', onResize, { passive: true });

        sceneRef.current = { renderer, scene };

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('mousemove', onMouse);
            window.removeEventListener('resize', onResize);
            document.removeEventListener('visibilitychange', onVisibility);
            ScrollTrigger.getAll().forEach(t => t.kill());
            // Dispose all geometries and materials
            scene.traverse(obj => {
                if (obj.geometry) obj.geometry.dispose();
                if (obj.material) {
                    if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
                    else obj.material.dispose();
                }
            });
            renderer.dispose();
        };
    }, []);

    return sceneRef;
}
