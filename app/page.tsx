"use client";
import Image from "next/image";
import image from "@/public/couple.png";
import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

export default function Home() {
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [noButtonSize, setNoButtonSize] = useState(1);
  const [showHearts, setShowHearts] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNoClick = () => {
    setNoButtonSize(Math.max(0.1, noButtonSize - 0.1));
    setYesButtonSize(yesButtonSize + 0.2);
  };

  const handleYesClick = () => {
    setShowConfetti(true);
    setShowHearts(true);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-r from-pink-100 to-purple-100">
      {showConfetti && (
        <ReactConfetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
        />
      )}
      <div className="text-center mb-8">
        <h1 className="leckerli text-5xl font-bold text-pink-600 mb-4">
          Will you be my valentine?
        </h1>
        <p className="text-xl text-gray-700">
          I promise to love you everyday of my life
        </p>
      </div>
      <div className="relative w-full max-w-md h-64 mb-8">
        <Image
          src={image}
          alt="Image of the person who will be mine forever"
          fill
          style={{ objectFit: "cover" }}
          className="rounded-lg shadow-lg"
        />
      </div>

      {showHearts && (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-fall"
              style={{
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 3 + 2}s`,
                animationDelay: `${Math.random() * 0.5}s`,
              }}
            >
              <span className="text-4xl">❤️</span>
            </div>
          ))}
        </div>
      )}
      {showHearts ? (
        <div className="text-center mt-8 animate-fade-in">
          <h2 className="text-3xl font-bold text-pink-600 mb-4">
            I knew you'd say YES
          </h2>
          <p className="text-xl text-gray-700">I love you so much! ❤️</p>
        </div>
      ) : (
        <div className="flex space-x-8 mt-8">
          <button
            onClick={handleYesClick}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
            style={{ transform: `scale(${yesButtonSize})` }}
          >
            Yes
          </button>
          <button
            onClick={handleNoClick}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
            style={{ transform: `scale(${noButtonSize})` }}
          >
            No
          </button>
        </div>
      )}
    </div>
  );
}
