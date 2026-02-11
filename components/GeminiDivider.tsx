"use client";

import { useMotionValue } from "framer-motion";

import { GoogleGeminiEffect } from "@/components/ui/google-gemini-effect";

export default function GeminiDivider() {
  const pathLengthFirst = useMotionValue(1);
  const pathLengthSecond = useMotionValue(1);
  const pathLengthThird = useMotionValue(1);
  const pathLengthFourth = useMotionValue(1);
  const pathLengthFifth = useMotionValue(1);

  return (
    <div className="relative h-52 w-full overflow-hidden bg-black">
      <GoogleGeminiEffect
        pathLengths={[
          pathLengthFirst,
          pathLengthSecond,
          pathLengthThird,
          pathLengthFourth,
          pathLengthFifth
        ]}
        title=""
        description=""
        hideText
        showBadge={false}
        className="gemini-divider !relative !top-0 [&_svg]:!top-[-30rem] md:[&_svg]:!top-[-30rem]"
      />
    </div>
  );
}
