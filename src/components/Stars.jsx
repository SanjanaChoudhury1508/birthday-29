import "./Stars.css";

export default function Stars() {
  return (
    <div className="stars">
      {[...Array(60)].map((_, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${20 + Math.random() * 20}s`,
            animationDelay: `${Math.random() * 20}s`,
          }}
        />
      ))}
    </div>
  );
}
