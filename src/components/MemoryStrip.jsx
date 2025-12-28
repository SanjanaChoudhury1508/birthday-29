export default function MemoryStrip() {
  const images = [
    "/images/1.jpg",
    "/images/2.jpg",
    "/images/3.jpg",
    "/images/4.jpg",
  ];

  return (
    <div className="memory-strip">
      {images.map((src, i) => (
        <img key={i} src={src} />
      ))}
    </div>
  );
}
