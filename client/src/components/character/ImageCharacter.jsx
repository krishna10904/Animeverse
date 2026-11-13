// For your own artwork: the picture leans toward the cursor with a 3D tilt.
export default function ImageCharacter({ src, name, look }) {
  const transform = `perspective(900px) rotateY(${look.x * 14}deg) rotateX(${-look.y * 10}deg) translate(${look.x * 8}px, ${look.y * 5}px)`;
  return <img src={src} alt={name} className="char-img" style={{ transform }} draggable="false" />;
}
