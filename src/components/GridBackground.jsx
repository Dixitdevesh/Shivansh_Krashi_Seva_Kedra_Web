const GridBackground = () => {
  return (
    <div className="grid-bg" aria-hidden="true">
      {/* Subtle floating particles via CSS */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            background: 'rgba(0, 255, 156, 0.2)',
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            animation: `gridFloat${i % 2 === 0 ? '' : '2'} ${6 + i * 1.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.8}s`,
            filter: 'blur(1px)',
          }}
        />
      ))}

      {/* Accent glow at center */}
      <div
        className="absolute rounded-full"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(11, 61, 46, 0.2) 0%, transparent 70%)',
          left: '50%',
          top: '35%',
          transform: 'translate(-50%, -50%)',
        }}
      />
    </div>
  );
};

export default GridBackground;
