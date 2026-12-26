"use client";

import QueryProvider from "./QueryProvider";
import { AuthProvider } from "@/context/AuthContext";

function Providers({ children }) {
  return (
    <QueryProvider>
      <AuthProvider>{children}</AuthProvider>
    </QueryProvider>
  );
}

export default Providers;
