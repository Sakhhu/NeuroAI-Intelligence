import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Vector {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

const DynamicBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const vectorsRef = useRef<Vector[]>([]);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize vectors
    const initVectors = () => {
      const vectors: Vector[] = [];
      const colors = ['#6366F1', '#8B5CF6', '#F59E0B', '#10B981', '#EF4444'];
      
      for (let i = 0; i < 50; i++) {
        vectors.push({
          id: i,
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 3 + 1,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
      vectorsRef.current = vectors;
    };

    initVectors();

    const animate = () => {
      ctx.fillStyle = 'rgba(15, 15, 35, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      vectorsRef.current.forEach((vector) => {
        // Update position
        vector.x += vector.vx;
        vector.y += vector.vy;

        // Bounce off walls
        if (vector.x <= 0 || vector.x >= canvas.width) vector.vx *= -1;
        if (vector.y <= 0 || vector.y >= canvas.height) vector.vy *= -1;

        // Draw vector
        ctx.beginPath();
        ctx.arc(vector.x, vector.y, vector.size, 0, Math.PI * 2);
        ctx.fillStyle = vector.color + '40';
        ctx.fill();

        // Draw connections
        vectorsRef.current.forEach((otherVector) => {
          if (vector.id !== otherVector.id) {
            const distance = Math.sqrt(
              Math.pow(vector.x - otherVector.x, 2) + 
              Math.pow(vector.y - otherVector.y, 2)
            );

            if (distance < 150) {
              ctx.beginPath();
              ctx.moveTo(vector.x, vector.y);
              ctx.lineTo(otherVector.x, otherVector.y);
              ctx.strokeStyle = vector.color + Math.floor((1 - distance / 150) * 40).toString(16);
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        });
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />
      
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-transparent to-purple-900/20" />
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-900/10 via-transparent to-transparent" />
      
      {/* Floating orbs */}
      <motion.div
        className="absolute top-20 left-20 w-96 h-96 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 blur-3xl"
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-gradient-to-r from-emerald-500/15 to-cyan-500/15 blur-3xl"
        animate={{
          x: [0, 40, -40, 0],
          y: [0, -30, 30, 0],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

export default DynamicBackground;
