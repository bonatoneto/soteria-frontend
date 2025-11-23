"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type VideoContextType = {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
};

const VideoContext = createContext<VideoContextType | undefined>(undefined);

export function VideoProvider({ children }: { children: ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <VideoContext.Provider value={{ isPlaying, setIsPlaying }}>
      {children}
    </VideoContext.Provider>
  );
}

export function useVideo() {
  const context = useContext(VideoContext);
  if (context === undefined) {
    throw new Error("useVideo must be used within a VideoProvider");
  }
  return context;
}
