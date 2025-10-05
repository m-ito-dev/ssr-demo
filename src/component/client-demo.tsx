"use client";

import { useEffect } from "react";

export const  ClientDemo = () => {
  useEffect(() => {
    console.log("🟢 [Client] ブラウザ側でClientLoggerが実行されました");
  }, []);

  return <p>ブラウザ側のJSも動いています（Hydration後）。</p>;
}