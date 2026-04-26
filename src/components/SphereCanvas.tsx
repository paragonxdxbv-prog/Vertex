import { useEffect, useRef } from "react";

export function SphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const points: { x: number; y: number; z: number }[] = [];
    const numPoints = 600;
    const radius = Math.min(width, height) * 0.35;

    // Golden spiral to distribute points on a sphere
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2; // 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      points.push({
        x: Math.cos(theta) * radiusAtY,
        y: y,
        z: Math.sin(theta) * radiusAtY,
      });
    }

    let rotationX = 0;
    let rotationY = 0;
    let animationFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      rotationX += 0.002;
      rotationY += 0.003;

      const cx = width / 2;
      const cy = height / 2;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        // Rotate Y
        const x1 = p.x * Math.cos(rotationY) - p.z * Math.sin(rotationY);
        const z1 = p.x * Math.sin(rotationY) + p.z * Math.cos(rotationY);

        // Rotate X
        const y2 = p.y * Math.cos(rotationX) - z1 * Math.sin(rotationX);
        const z2 = p.y * Math.sin(rotationX) + z1 * Math.cos(rotationX);

        // Project
        const scale = 300 / (300 + z2 * radius);
        const projectedX = cx + x1 * radius * scale;
        const projectedY = cy + y2 * radius * scale;

        // Draw point
        const alpha = Math.max(0.1, (z2 + 1) / 2); // Fade points in back
        ctx.fillStyle = `rgba(255, 107, 0, ${alpha})`;
        ctx.beginPath();
        // Dynamic size based on depth
        ctx.arc(projectedX, projectedY, 2 * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <div className="absolute inset-0 bg-brand-orange/20 blur-[100px] rounded-full scale-75 opacity-30 mix-blend-screen" />
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
