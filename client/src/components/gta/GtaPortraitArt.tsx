import React from "react";
import profilePic from "@/assets/profile pic.png";

interface GtaPortraitArtProps {
  alt: string;
  className?: string;
  priority?: boolean;
  /** Optional custom poster/illustration URL to override the default profile photo */
  src?: string;
}

/**
 * Shared posterized, comic-halftone "loading screen art" frame.
 * SWAP IMAGE HERE: replace `client/src/assets/profile pic.png` or pass a custom `src` prop.
 */
const GtaPortraitArt: React.FC<GtaPortraitArtProps> = ({
  alt,
  className = "",
  priority = false,
  src = profilePic,
}) => {
  return (
    <div
      className={`relative overflow-hidden border-2 border-black bg-vice-slate shadow-[0_0_0_2px_#ff2e93,0_16px_40px_rgba(0,0,0,0.65)] ${className}`}
    >
      {/* Sunset backdrop behind portrait */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-vice-pink via-vice-orange to-vice-asphalt opacity-90"
      />

      {/* Retro sun disc silhouette */}
      <div
        aria-hidden="true"
        className="absolute top-[12%] left-1/2 -translate-x-1/2 w-[78%] aspect-square rounded-full bg-gradient-to-b from-vice-gold via-vice-orange to-vice-pink opacity-55"
      />

      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="relative z-10 w-full h-full object-cover object-top mix-blend-luminosity gta-posterize-img"
      />

      {/* Vice sunset duotone glaze */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-vice-pink/35 via-transparent to-vice-gold/30 mix-blend-color"
      />

      {/* Comic halftone dots overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 gta-halftone opacity-45"
      />

      {/* Subtle comic ink vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(11,10,15,0.72)_100%)]"
      />
    </div>
  );
};

export default GtaPortraitArt;
