import { forwardRef, useRef } from "react";

const MusicToggle = forwardRef((props, ref) => {
  const audioRef = useRef(null);

  const play = () => {
    audioRef.current?.play();
  };

  const pause = () => {
    audioRef.current?.pause();
  };

  // expose methods
  if (ref) {
    ref.current = { play, pause };
  }

  return (
    <audio
      ref={audioRef}
      src="/music/birthday.mp3"
      loop
    />
  );
});

export default MusicToggle;
