import { useState } from "react";
import "./CelebrationPage.css";
import TypeMessage from "./TypeMessage";
import PhotoStrip from "./PhotoStrip";

function CelebrationPage({ musicRef }) {
  const [step, setStep] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  return (
    <div className="celebration-page">
      <h1>🎉 Happy Birthday Rahul 🎉</h1>

      <div className="controls">
        {step === 0 && (
          <button onClick={() => setStep(1)}>
            💡 Turn on Lights
          </button>
        )}

        {step === 1 && (
          <button
            onClick={() => {
              musicRef?.current?.play();
              setStep(2);
            }}
          >
            🎵 Play Music
          </button>
        )}

        {step === 2 && (
          <button onClick={() => setStep(3)}>
            🎂 Show Cake
          </button>
        )}

        {step === 3 && (
          <button onClick={() => setStep(4)}>
            🎈 Balloons
          </button>
        )}
      </div>

      <div className="decorations">
        {step >= 1 && <div className="lights">✨✨✨</div>}
        {step >= 3 && <div className="cake">🎂</div>}
        {step >= 4 && <div className="balloons">🎈 🎈 🎈</div>}
      </div>
      
      <br>
      </br>
<br></br>
      <button onClick={() => setShowMessage(true)}>
        💌 Show Message
      </button>

      <TypeMessage
        start={showMessage}
        text={`Rahul,

Another year older.
Still undefeated.
Still creating.

May your Blender be clean
and your shaders bug-free.

— Sanjana`}
      />
      <PhotoStrip />
    </div>

  );
}

export default CelebrationPage;
