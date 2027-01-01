"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function TrackingScripts() {
  useEffect(() => {
    if (!document.getElementById("google-tag-manager-loader")) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

      const tagManager = document.createElement("script");
      tagManager.id = "google-tag-manager-loader";
      tagManager.async = true;
      tagManager.src = "https://www.googletagmanager.com/gtm.js?id=GTM-TVZ27BX8";
      document.head.appendChild(tagManager);
    }

    if (!document.getElementById("meta-pixel-loader")) {
      const pixelBootstrap = document.createElement("script");
      pixelBootstrap.id = "meta-pixel-loader";
      pixelBootstrap.textContent = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','2614603269046093');fbq('track','PageView');`;
      document.head.appendChild(pixelBootstrap);
    }
  }, []);

  return null;
}
