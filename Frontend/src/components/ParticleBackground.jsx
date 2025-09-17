import React, { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim"; // ✅ 只加载必要功能

export default function ParticleBackground() {
  console.log("ParticleBackground component rendered"); // ✅ 调试信息
  const particlesInit = useCallback(async (engine) => {
    console.log("tsparticles engine initialized"); // ✅ 调试信息
    await loadSlim(engine); // ✅ 初始化粒子引擎（v2 必需）
    console.log("tsparticles engine loaded"); // ✅ 调试信息
  }, []);



  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: true, zIndex: 0 },
        background: { color: "#170a2e" },
        fpsLimit: 60,
        interactivity: {
          events: {
            onClick: { enable: true, mode: "push" },
            onHover: { enable: true, mode: "repulse" },
          },
          modes: {
            push: { quantity: 3 },
            repulse: { distance: 100 },
          },
        },
        particles: {
          number: { value: 200, density: { enable: true, area: 800 } },
          color: { value: "#ffffff" },
          shape: { type: "circle" },
          opacity: { value: 0.5 },
          size: { value: { min: 1, max: 3 } },
          move: { enable: true, speed: 1, outModes: { default: "bounce" } },
        },
        detectRetina: true,
      }}
    />
  );
}
