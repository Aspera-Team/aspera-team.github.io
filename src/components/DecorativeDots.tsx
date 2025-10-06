export default function DecorativeDots() {
  const dots = [
    { size: 'w-3 h-3', color: 'bg-purple-500', top: '10%', left: '5%', opacity: 'opacity-60' },
    { size: 'w-2 h-2', color: 'bg-blue-500', top: '15%', left: '90%', opacity: 'opacity-60' },
    { size: 'w-4 h-4', color: 'bg-yellow-400', top: '40%', left: '95%', opacity: 'opacity-50' },
    { size: 'w-2 h-2', color: 'bg-pink-500', top: '70%', left: '10%', opacity: 'opacity-60' },
    { size: 'w-3 h-3', color: 'bg-indigo-500', top: '90%', left: '80%', opacity: 'opacity-60' },
    { size: 'w-2 h-2', color: 'bg-teal-400', top: '5%', left: '50%', opacity: 'opacity-50' },
  ];

  return (
    <>
      {dots.map((dot, index) => (
        <div
          key={index}
          className={`absolute rounded-full pointer-events-none ${dot.size} ${dot.color} ${dot.opacity}`}
          style={{ top: dot.top, left: dot.left }}
        />
      ))}
    </>
  );
}
