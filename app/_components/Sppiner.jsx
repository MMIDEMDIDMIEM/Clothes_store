"use client";

import { HashLoader  } from 'react-spinners'; // Spinner

export default function Spinner() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <HashLoader color="#4F46E5" loading={true} size={50} />
    </div>
  );
}
