'use client';

import React, { useRef } from 'react';

export function WatermelonSlice3D(props: { width?: number; height?: number; speed?: number }) {
  const { width = 200, height = 200 } = props;

  return (
    <div style={{ width, height }} className="flex items-center justify-center">
      <span className="text-4xl animate-bounce">🍉</span>
    </div>
  );
}