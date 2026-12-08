import { GiHighKick } from "react-icons/gi";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-9999 bg-black text-white flex items-center justify-center">
      <div className="flex flex-col items-center">
        <div className="relative w-28 h-28 flex items-center justify-center">
          <div className="absolute inset-0 border border-white/20 rounded-full animate-ping" />
          <div className="karate-kick">
            <GiHighKick className="text-white text-7xl" />
          </div>
        </div>
        <h1 className="mt-6 text-xl sm:text-2xl font-bold tracking-[0.25em]">
          KarateSphere
        </h1>
        <div className="mt-7 w-40 h-0.5 bg-gray-800 overflow-hidden">
          <div className="loading-line h-full bg-white" />
        </div>
      </div>
    </div>
  );
}
