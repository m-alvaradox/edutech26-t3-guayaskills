"use client";
import Image from "next/image";

export default function Shell({ children }) {
  return (
    <>
      <nav className="nav noprint">
        <div className="brand">
          <Image src="/arco-logo.png" alt="Logo de ARCO" width={52} height={34} priority />
          <b>ARCO</b>
        </div>
      </nav>
      <main>{children}</main>
    </>
  );
}
