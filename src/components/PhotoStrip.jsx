import "./PhotoStrip.css";

const photos = [
  "https://i.pinimg.com/736x/2b/91/e3/2b91e3ef3b7e95dcf6ab530e607a90c6.jpg",
  "https://i.pinimg.com/1200x/c9/f0/3e/c9f03e50edf3a549c4a6a29bec0d9145.jpg",
  "https://i.pinimg.com/736x/cd/0d/4b/cd0d4bb19f779c06ec3905a5cdda5f9f.jpg",
  "https://i.pinimg.com/736x/f7/5a/14/f75a142b49641e72458e13dbceabce20.jpg",
  "https://i.pinimg.com/1200x/2f/4a/8b/2f4a8b6e147d1398e092735f44a4a9ef.jpg",
  "https://i.pinimg.com/736x/b0/f0/ee/b0f0ee30448ce4339865e3d87c6d3c0a.jpg",
  "https://i.pinimg.com/1200x/4f/69/bd/4f69bd6036964809147a5fae6aa35d50.jpg",
  "https://media.tenor.com/VRk_LwZiohgAAAAM/dance-skeleton.gif",
  "https://media.tenor.com/DDWqq-dWLD8AAAAM/racon.gif",
];

export default function PhotoStrip() {
  return (
    <div className="strip-wrapper">
      <div className="strip-track">
        {photos.concat(photos).map((src, i) => (
          <div className="strip-item" key={i}>
            <img src={src} alt={`memory-${i}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
