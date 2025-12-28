import CelebrationPage from "./components/CelebrationPage";
import MusicToggle from "./components/MusicToggle";
import "./App.css";
import { useRef } from "react";

function App() {
  const musicRef = useRef(null);

  return (
    <div className="app">
      {/* Music controller */}
      <MusicToggle ref={musicRef} />

      {/* Celebration page */}
      <CelebrationPage musicRef={musicRef} />
    </div>
  );
}

export default App;
