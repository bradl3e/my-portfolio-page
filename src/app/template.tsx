import { ViewTransition, type ReactNode } from "react";

// Überblendet die Seiten beim Wechsel. Anders als ein Layout entsteht ein Template jedes Mal neu
export default function Template({ children }: Readonly<{ children: ReactNode }>) {
  return <ViewTransition default="none" enter="auto" exit="auto">{children}</ViewTransition>;
}
