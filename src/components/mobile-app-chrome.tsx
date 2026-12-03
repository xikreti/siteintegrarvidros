"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MobileTabBar } from "./mobile-tab-bar";
import { MobileTopBar } from "./mobile-top-bar";
import type { ServiceMenuItem } from "./services-menu";

const TOP_ZONE = 80;
const DELTA = 6;

/** Barras superior e inferior do app mobile: somem ao rolar para baixo e voltam ao rolar para cima. */
export function MobileAppChrome({ serviceLinks }: { serviceLinks: readonly ServiceMenuItem[] }) {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;

      if (y < TOP_ZONE) {
        setHidden(false);
        lastY = y;
      } else if (delta > DELTA) {
        setHidden(true);
        lastY = y;
      } else if (delta < -DELTA) {
        setHidden(false);
        lastY = y;
      }

      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <MobileTopBar hidden={hidden} />
      <MobileTabBar hidden={hidden} serviceLinks={serviceLinks} />
    </>
  );
}
