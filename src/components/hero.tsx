"use client";

import { useUser, SignInButton } from "@clerk/nextjs";
import Link from "next/link";
import { Button } from "./ui/button";

const Hero = () => {
  const { isSignedIn } = useUser();

  return (
    <div className="flex flex-col items-center text-center py-32 px-6 max-w-6xl mx-auto">
      <div
        className="flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm mb-8"
        style={{
          borderColor: "rgba(45,106,79,0.3)",
          background: "rgba(149,213,178,0.15)",
          color: "#2D6A4F",
        }}
      >
        <span
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ background: "#52B788" }}
        />
        AI-Powered Fitness Coach
      </div>

      <h1 className="text-7xl font-bold leading-tight tracking-tight mb-8">
        Your body.
        <br />
        <span style={{ color: "#2D6A4F", fontStyle: "italic" }}>
          Smarter
        </span>{" "}
        training.
      </h1>

      <p className="text-muted-foreground text-xl mb-12 max-w-2xl leading-relaxed">
        Chat with your personal AI trainer, get a custom workout and diet plan,
        and track every session — all in one place.
      </p>

      <div className="flex items-center gap-4">
        {isSignedIn ? (
          <>
            <Link href="/generate-program">
              <Button
                className="text-base px-8 py-6"
                style={{ background: "#2D6A4F", color: "#fff" }}
              >
                Start training
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                variant="outline"
                className="text-base px-8 py-6"
                style={{ borderColor: "rgba(45,106,79,0.5)", color: "#2D6A4F" }}
              >
                View workouts
              </Button>
            </Link>
          </>
        ) : (
          <SignInButton>
            <Button
              className="text-base px-10 py-6"
              style={{ background: "#2D6A4F", color: "#fff" }}
            >
              Get started
            </Button>
          </SignInButton>
        )}
      </div>

      <div
        className="mt-20 w-full max-w-2xl bg-white rounded-2xl overflow-hidden border"
        style={{ borderColor: "rgba(149,213,178,0.4)" }}
      >
        <div
          className="p-5 flex items-center gap-3"
          style={{ background: "#2D6A4F" }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium"
            style={{ background: "#95D5B2", color: "#2D6A4F" }}
          >
            S
          </div>
          <div>
            <p className="text-base font-medium text-white">SculptAI Coach</p>
            <p className="text-sm" style={{ color: "#95D5B2" }}>
              Online now
            </p>
          </div>
        </div>
        <div
          className="p-6 flex flex-col gap-4"
          style={{ background: "#FAFAF8" }}
        >
          <div
            className="self-start max-w-sm bg-white border rounded-2xl rounded-bl-sm px-5 py-4 text-base"
            style={{ borderColor: "rgba(149,213,178,0.3)" }}
          >
            Hey! I'm your SculptAI coach. What's your main fitness goal right
            now?
          </div>
          <div
            className="self-end max-w-sm px-5 py-4 text-base text-white rounded-2xl rounded-br-sm"
            style={{ background: "#2D6A4F" }}
          >
            I want to build muscle and lose some fat. I have dumbbells at home.
          </div>
          <div
            className="self-start max-w-sm bg-white border rounded-2xl rounded-bl-sm px-5 py-4 text-base"
            style={{ borderColor: "rgba(149,213,178,0.3)" }}
          >
            Perfect. I'll build you a 4-day program around that. How many days a
            week can you train?
          </div>
          <div
            className="self-end max-w-sm px-5 py-4 text-base text-white rounded-2xl rounded-br-sm"
            style={{ background: "#2D6A4F" }}
          >
            4 days works for me.
          </div>
          <div
            className="self-start max-w-sm bg-white border rounded-2xl rounded-bl-sm px-5 py-4 text-base"
            style={{ borderColor: "rgba(149,213,178,0.3)" }}
          >
            Got it. Generating your personalized plan now...
          </div>
        </div>
        <div
          className="p-5 border-t flex gap-3"
          style={{ borderColor: "rgba(149,213,178,0.2)", background: "#fff" }}
        >
          <div
            className="flex-1 rounded-full px-5 py-3 text-base text-muted-foreground border"
            style={{
              borderColor: "rgba(149,213,178,0.3)",
              background: "#F8F7F4",
            }}
          >
            Message your coach...
          </div>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "#2D6A4F" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M22 2L11 13M22 2L15 22 11 13 2 9l20-7z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
