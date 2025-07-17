'use client';

import React, { useEffect, useRef, memo } from 'react';

function TradingViewWidget() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(
    () => {
      if (!container.current) return;
      
      // Clear the container before appending the script
      container.current.innerHTML = '';

      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js";
      script.type = "text/javascript";
      script.async = true;
      script.innerHTML = `
        {
          "colorTheme": "light",
          "dateRange": "12M",
          "locale": "id",
          "largeChartUrl": "",
          "isTransparent": false,
          "showFloatingTooltip": false,
          "plotLineColorGrowing": "rgba(230, 107, 36, 1)",
          "plotLineColorFalling": "rgba(230, 107, 36, 1)",
          "gridLineColor": "rgba(240, 243, 250, 0)",
          "scaleFontColor": "#0F0F0F",
          "belowLineFillColorGrowing": "rgba(230, 107, 36, 0.12)",
          "belowLineFillColorFalling": "rgba(230, 107, 36, 0.12)",
          "belowLineFillColorGrowingBottom": "rgba(230, 107, 36, 0)",
          "belowLineFillColorFallingBottom": "rgba(230, 107, 36, 0)",
          "symbolActiveColor": "rgba(230, 107, 36, 0.12)",
          "tabs": [
            {
              "title": "IHSG",
              "symbols": [
                {
                  "s": "IDX:COMPOSITE",
                  "d": "IHSG"
                },
                {
                  "s": "IDX:TAPG",
                  "d": "TAPG"
                },
                {
                  "s": "IDX:BBCA",
                  "d": "BBCA"
                },
                {
                  "s": "IDX:BBRI",
                  "d": "BBRI"
                },
                {
                  "s": "IDX:BMRI",
                  "d": "BMRI"
                },
                {
                  "s": "IDX:BRIS",
                  "d": "BRIS"
                },
                {
                  "s": "IDX:BBNI",
                  "d": "BBNI"
                }
              ],
              "originalTitle": "IHSG"
            }
          ],
          "width": "100%",
          "height": "550",
          "showSymbolLogo": true,
          "showChart": true
        }`;
      
      // Check if the script is already there to avoid duplicates on re-renders
      if (!container.current.querySelector('script')) {
        container.current.appendChild(script);
      }
    },
    []
  );

  return (
    <div className="tradingview-widget-container" ref={container} style={{ width: '100%', maxWidth: '800px', height: '550px' }}>
      <div className="tradingview-widget-container__widget"></div>
      <div className="tradingview-widget-copyright" style={{ display: 'none' }}>
        <a href="https://www.tradingview.com/" rel="noopener nofollow" target="_blank">
          <span className="blue-text">Track all markets on TradingView</span>
        </a>
      </div>
    </div>
  );
}

export default memo(TradingViewWidget);
