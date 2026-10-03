"use client";

import dynamic from "next/dynamic";

/** Der Assistent wird erst nach dem Seitenaufbau geladen; er erscheint ohnehin erst beim Scrollen */
export const AssistantLazy = dynamic(() => import("@/components/Assistant").then((m) => m.Assistant), {
  ssr: false,
});
