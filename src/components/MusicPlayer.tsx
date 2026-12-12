import { useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';

const SONG_URL = '/Tere%20Liye%20-%20Shreya%20Ghoshal%20_%20Atif%20Aslam.mp3';

const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackError, setPlaybackError] = useState<string | null>(null);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    setPlaybackError(null);
    try {
      await audio.play();
    } catch (error) {
      console.error('Playback error:', error);
      setIsPlaying(false);
      setPlaybackError('Song could not be played. Please check the audio file.');
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={SONG_URL}
        preload="none"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />
      {playbackError && (
        <p role="status" className="fixed bottom-24 right-6 z-50 rounded-xl bg-card/95 px-4 py-2 text-sm text-rose-deep shadow-lg">
          {playbackError}
        </p>
      )}
      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-primary/90 px-5 py-4 text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 hover:bg-primary animate-pulse-glow"
        aria-label={isPlaying ? 'Pause song' : 'Start song'}
        aria-pressed={isPlaying}
      >
        {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
        <span className="font-romantic text-lg">{isPlaying ? 'Pause Song' : 'Start Song'}</span>
        <Music className="w-5 h-5" />
      </button>
    </>
  );
};

export default MusicPlayer;
