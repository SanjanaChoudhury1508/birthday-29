import { useEffect, useState } from "react";
import "./TypeMessage.css";

function TypeMessage({
  text = "",
  speed = 40,
  start = false,
  onComplete,
}) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    if (!start) return;

    let index = 0;
    setDisplayedText("");
    
    const interval = setInterval(() => {
      index += 1;
      setDisplayedText(text.slice(0, index));

      if (index >= text.length) {
        clearInterval(interval);
        onComplete && onComplete();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [start, text, speed, onComplete]);

  return (
    <div className="type-message">
      <p>{displayedText}</p>
      <span className="cursor">▍</span>

      

    </div>
  );
}

export default TypeMessage;
