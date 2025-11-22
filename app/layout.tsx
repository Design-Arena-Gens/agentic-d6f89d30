export const metadata = {
  title: "Futsal Fatigue and Landing Biomechanics ? Elite Female Players",
  description:
    "Original article with simulated data: The effect of futsal-specific functional fatigue on shock absorption strategies and lower-limb kinematics during single-leg landing in elite female futsal players."
};

import "./globals.css";
import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}

