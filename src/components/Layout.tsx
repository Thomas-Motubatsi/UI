import type { ReactNode } from "react";
import Navbar from "./Navbar";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="app-shell">
      <div className="app-shell__glow" aria-hidden />
      <Navbar />
      <main className="app-main">{children}</main>
    </div>
  );
}
