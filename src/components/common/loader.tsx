"use client";

import { Dumbbell } from "lucide-react";

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background">
      <div className="relative">
        <Dumbbell className="h-16 w-16 animate-spin text-primary" />
      </div>
    </div>
  );
};

export default Loader;
