"use client";

import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import {
  DumbbellIcon,
  HomeIcon,
  MessageCircleIcon,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

const Navbar = () => {
  const { isSignedIn } = useUser();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-md border-b border-border py-3">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div
            className="p-1 rounded"
            style={{ background: "rgba(45,106,79,0.1)" }}
          >
            <DumbbellIcon className="w-4 h-4" style={{ color: "#2D6A4F" }} />
          </div>
          <span className="text-xl font-bold font-mono">
            Sculpt<span style={{ color: "#2D6A4F" }}>AI</span>
          </span>
        </Link>

        <nav className="flex items-center gap-5">
          {isSignedIn ? (
            <>
              <Link
                href="/generate-program"
                className="flex items-center gap-1.5 text-sm transition-colors hover:text-[#2D6A4F]"
              >
                <MessageCircleIcon size={16} />
                <span>Generate</span>
              </Link>

              <Link
                href="/dashboard"
                className="flex items-center gap-1.5 text-sm transition-colors hover:text-[#2D6A4F]"
              >
                <DumbbellIcon size={16} />
                <span>Workouts</span>
              </Link>

              <UserButton />
            </>
          ) : (
            <SignInButton>
              <Button
                variant="outline"
                style={{ borderColor: "rgba(45,106,79,0.5)", color: "#2D6A4F" }}
              >
                Sign in
              </Button>
            </SignInButton>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
