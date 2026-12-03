"use client";

import Script from "next/script";
import { analyticsConfig } from "@/lib/analytics";

/**
 * Carrega integrações somente quando os IDs reais estiverem configurados via variáveis de ambiente.
 * Sem IDs configurados, nenhum script de terceiros é injetado (zero impacto em performance).
 */
export function AnalyticsScripts() {
  const { gaMeasurementId, gtmId } = analyticsConfig;

  return (
    <>
      {gtmId && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}
      {gaMeasurementId && !gtmId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaMeasurementId}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
    </>
  );
}
