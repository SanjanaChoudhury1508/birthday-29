export default function Cake() {
  return (
    <div className="cake">
      <div className="layer top"></div>
      <div className="layer mid"></div>
      <div className="layer bottom"></div>
      <div className="candles">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="candle">
            <div className="flame"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
