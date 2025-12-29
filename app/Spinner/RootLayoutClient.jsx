"use client";

import { useEffect, useState } from "react";
import Spinner from "../_components/Sppiner";

export default function RootLayoutClient({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Spinner />;
  return <>{children}</>;
}
