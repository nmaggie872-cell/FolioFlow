import React, { useEffect, useRef } from 'react';

export const InteractiveGradientCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let targetX = mouseX;
    let targetY = mouseY;
    let animId: number;

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      // Fluid ease towards mouse
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      // Radial gradient centered on mouse with mjnyamdavaa.com indigo color (#6366f1)
      const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 650);
      gradient.addColorStop(0, 'rgba(99, 102, 241, 0.16)');
      gradient.addColorStop(0.35, 'rgba(129, 140, 248, 0.08)');
      gradient.addColorStop(0.7, 'rgba(168, 85, 247, 0.03)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="gradient-canvas"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};
