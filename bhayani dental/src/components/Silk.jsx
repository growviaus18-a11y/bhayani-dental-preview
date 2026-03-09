// Silk.jsx – optimised: IntersectionObserver pause + throttled to ~30fps
import { useEffect, useRef } from 'react';

const Silk = ({
    speed = 5,
    scale = 1,
    color = '#7B7481',
    noiseIntensity = 1.5,
    rotation = 0,
    className = '',
}) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let time = 0;
        let visible = true;
        let lastRender = 0;
        const FPS_INTERVAL = 1000 / 30; // throttle to 30fps

        const hex2rgb = (hex) => ({
            r: parseInt(hex.slice(1, 3), 16),
            g: parseInt(hex.slice(3, 5), 16),
            b: parseInt(hex.slice(5, 7), 16),
        });
        const rgb = hex2rgb(color);

        const resize = () => {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = canvas.parentElement.clientHeight;
        };
        window.addEventListener('resize', resize, { passive: true });
        resize();

        const noise = (x, y, t) =>
            Math.sin(x * 0.05 * scale + t) * Math.cos(y * 0.05 * scale + t) * noiseIntensity;

        const draw = (timestamp) => {
            animationFrameId = requestAnimationFrame(draw);
            if (!visible) return;

            // Throttle to 30fps
            const elapsed = timestamp - lastRender;
            if (elapsed < FPS_INTERVAL) return;
            lastRender = timestamp - (elapsed % FPS_INTERVAL);

            time += speed * 0.005;

            ctx.fillStyle = `rgba(11, 28, 45, 0.1)`;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const cx = canvas.width / 2;
            const cy = canvas.height / 2;

            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(rotation);
            ctx.translate(-cx, -cy);
            ctx.lineWidth = 1.5;

            // Wider step (was 40→56 rows, 20→24 cols) = fewer draw calls
            for (let y = 0; y < canvas.height; y += 56) {
                ctx.beginPath();
                for (let x = 0; x < canvas.width; x += 24) {
                    const n = noise(x, y, time);
                    const yOffset = y + n * 30;
                    if (x === 0) {
                        ctx.moveTo(x, yOffset);
                    } else {
                        const prevX = x - 24;
                        const prevYOffset = y + noise(prevX, y, time) * 30;
                        ctx.quadraticCurveTo(prevX + 12, prevYOffset, x, yOffset);
                    }
                }
                const alpha = Math.max(0.1, 0.8 - (y / canvas.height));
                ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
                ctx.stroke();
            }

            ctx.restore();
        };

        // Pause drawing when scrolled out of view
        const observer = new IntersectionObserver(
            ([entry]) => { visible = entry.isIntersecting; },
            { threshold: 0 }
        );
        observer.observe(canvas);

        animationFrameId = requestAnimationFrame(draw);

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
            observer.disconnect();
        };
    }, [speed, scale, color, noiseIntensity, rotation]);

    return (
        <canvas
            ref={canvasRef}
            className={className}
            style={{ width: '100%', height: '100%', display: 'block', pointerEvents: 'none' }}
        />
    );
};

export default Silk;
