"use client";

import { useEffect } from "react";
import { installStoragePolyfill } from "@/lib/storagePolyfill";

export default function ClientBootstrap() {
  useEffect(() => {
    installStoragePolyfill();
  }, []);
  return null;
}
