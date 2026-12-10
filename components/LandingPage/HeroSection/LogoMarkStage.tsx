"use client";

import dynamic from "next/dynamic";

/**
 * Client boundary for the hero's 3D mark. Keeping the `dynamic` call here (and
 * not in the server-rendered hero) is what lets Three.js load on its own chunk
 * after the page is interactive — the headline never waits on it.
 *
 * While the chunk is in flight, the glow behind this box is what shows.
 */
const LogoMark3D = dynamic(() => import("./LogoMark3D"), { ssr: false });

const LogoMarkStage = () => <LogoMark3D />;

export default LogoMarkStage;
