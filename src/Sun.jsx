import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;
void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  vPosition = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const fragmentShader = `
precision highp float;
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;
float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(.1, .2, .3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x),
                 mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                 mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) {
  float value = 0.0;
  float amplitude = .52;
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p *= 2.03;
    amplitude *= .49;
  }
  return value;
}
void main() {
  vec3 p = normalize(vPosition);
  float currents = fbm(p * 4.5 + vec3(0.0, uTime * .075, uTime * .028));
  float detail = fbm(p * 12.0 - vec3(uTime * .035, uTime * .018, 0.0));
  float granulation = smoothstep(.30, .78, currents * .69 + detail * .39);
  float limb = pow(max(dot(normalize(vNormal), normalize(vec3(-.38,.48,1.0))), 0.0), .48);
  vec3 deep = vec3(.46, .075, .024);
  vec3 orange = vec3(1.0, .255, .046);
  vec3 gold = vec3(1.0, .67, .245);
  vec3 color = mix(deep, orange, smoothstep(.16, .83, currents));
  color = mix(color, gold, smoothstep(.54, .88, detail) * .59);
  color *= .58 + granulation * .57;
  color *= .48 + limb * .72;
  gl_FragColor = vec4(color, 1.0);
}`;

export default function Sun() {
    const mountRef = useRef(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return undefined;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
        camera.position.z = 5.25;
        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: "low-power",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        const material = new THREE.ShaderMaterial({
            uniforms: { uTime: { value: 0 } },
            vertexShader,
            fragmentShader,
        });
        const sun = new THREE.Mesh(
            new THREE.SphereGeometry(1.08, 112, 112),
            material,
        );
        sun.rotation.x = -0.16;
        scene.add(sun);

        const resize = () => {
            const width = mount.clientWidth;
            const height = mount.clientHeight;
            if (!width || !height) return;
            renderer.setSize(width, height, false);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        };
        resize();
        const observer = new ResizeObserver(resize);
        observer.observe(mount);

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        let frameId;
        const clock = new THREE.Clock();
        const render = () => {
            frameId = window.requestAnimationFrame(render);
            material.uniforms.uTime.value = reduceMotion
                ? 0
                : clock.getElapsedTime();
            if (!reduceMotion) sun.rotation.y += 0.00075;
            renderer.render(scene, camera);
        };
        render();

        return () => {
            window.cancelAnimationFrame(frameId);
            observer.disconnect();
            sun.geometry.dispose();
            material.dispose();
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, []);

    return (
        <div className="three-sun-mount" ref={mountRef} aria-hidden="true" />
    );
}
