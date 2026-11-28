"use client";

import SignedIn from "./signedin";
import { useState, useRef } from "react";

export default function SignIn() {
  const [name, setName] = useState("");
  const [family, setFamily] = useState("Riddler");
  const [signedIn, setSignedIn] = useState(false);
  const [playing, setPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);

  const handleChange = (event: any) => {
    setName(event.target.value);
  };

  const handleFamilyChange = (event: any) => {
    setFamily(event.target.value);
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch (error) {
        console.error("Unable to play music:", error);
      }
    }
  };

  const handleSubmit = (event: any) => {
    event.preventDefault();
    setSignedIn(true);
  };

  if (signedIn) {
    return <SignedIn name={name} family={family} />;
  } else {
    return (
      <div className="text-center m-10 flex flex-col gap-8 items-center">
        {/* Christmas Music Player */}

        <audio
          ref={audioRef}
          src="/christmas-music.mp3"
          loop
          onEnded={() => setPlaying(false)}
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
        />

        <button
          type="button"
          onClick={toggleMusic}
          className="bg-green-800 text-white px-5 py-2 rounded-xl box-pop font-semibold transition duration-300 hover:bg-green-700"
        >
          {playing ? "🔇 Turn Music Off" : "🎄 Play Christmas Music"}
        </button>

        <h1 className="text-2xl font-semibold">Enter your name to continue:</h1>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center gap-5"
        >
          <input
            className="bg-amber-50 border border-amber-200 px-4 py-2 rounded-xl box-pop"
            placeholder="Name"
            value={name}
            onChange={handleChange}
            required
          />
          <p className="text-stone-600">
            If you have already signed up use the exact same name as before.
          </p>
          <div className="bg-amber-50 border border-amber-200 flex flex-col justify-center items-center px-4 py-2 rounded-xl gap-2">
            <label htmlFor="family" className="font-semibold">
              Choose a family list:
            </label>
            <select
              name="family"
              id="family"
              value={family}
              onChange={handleFamilyChange}
              className="bg-[#A52A36] text-white rounded-lg box-pop px-2 py-1"
            >
              <option value="Riddler">Riddler</option>
              <option value="palmer">Palmer</option>
              <option value="jones">Jones</option>
            </select>
          </div>
          <button className="bg-green-800 text-white px-4 py-2 rounded-xl box-pop font-semibold transition duration-300 hover:bg-green-700">
            CONTINUE
          </button>
        </form>
      </div>
    );
  }
}
