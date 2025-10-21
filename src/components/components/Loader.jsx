import React from "react";
import { Html, useProgress } from "@react-three/drei";

const CanvasLoader = () => {
  const { progress } = useProgress();
  const normalized = Math.min(progress, 100);

  return (
    <Html center>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "120px",
          height: "120px",
        }}
      >
        <svg width="100" height="100" viewBox="0 0 100 100">
          {/* الخلفية */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="#2a2a2a"
            strokeWidth="10"
            fill="none"
          />

          {/* الدائرة اللي تتعمر */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="url(#grad)"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 45}
            strokeDashoffset={2 * Math.PI * 45 * (1 - normalized / 100)}
            style={{
              transition: "stroke-dashoffset 0.3s ease",
            }}
          />

          {/* Gradient بنفس اللون */}
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#915eff" />
              <stop offset="100%" stopColor="#b08bff" />
            </linearGradient>
          </defs>
        </svg>

        {/* النسبة المئوية */}
        <p
          style={{
            marginTop: "-70px",
            color: "#f1f1f1",
            fontWeight: "700",
            fontSize: "16px",
            letterSpacing: "1px",
          }}
        >
          {normalized.toFixed(0)}%
        </p>
      </div>
    </Html>
  );
};

export default CanvasLoader;
