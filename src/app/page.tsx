"use client";

import SignIn from "./components/signin";
import { Mountains_of_Christmas } from "next/font/google";

const christmas = Mountains_of_Christmas({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default function Home() {
  return (
    <div className="text-center my-10">
      <h1 className={`${christmas.className} text-5xl px-4 text-[#A52A36]`}>
        The Riddler Family Christmas List
      </h1>
      <SignIn />
    </div>
  );
}
