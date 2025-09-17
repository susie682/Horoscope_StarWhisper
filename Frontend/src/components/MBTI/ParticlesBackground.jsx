
import React from "react";
import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const ParticlesBackground = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none"
      }}
      options={{
        fullScreen: { enable: false },
        background: { color: "transparent" },
        particles: {
          number: {
            value: 160,
            density: { enable: true, area: 800 }
          },
          color: { value: "#ffffff" },
          opacity: {
            value: 0.4,
            random: true,
            anim: {
              enable: true,
              speed: 0.6,
              opacity_min: 0.2,
              sync: false
            }
          },
          size: {
            value: 4.5,
            random: true,
            anim: {
              enable: true,
              speed: 1,
              size_min: 2,
              sync: false
            }
          },
          move: {
            enable: true,
            speed: 0.5,
            direction: "none",
            outMode: "out"
          }
        },
        interactivity: {
          events: {
            onHover: { enable: false },
            onClick: { enable: false },
            resize: true
          }
        },
        retina_detect: true
      }}
    />
  );
};

export default ParticlesBackground;
