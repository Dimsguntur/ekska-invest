'use client';

import React, { useEffect, useRef, memo } from 'react';

function TradingViewWidget() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(
    () => {
      if (!container.current) return;
      
      // Clear the container before appending the script to avoid duplicates on re-render
      container.current.innerHTML = '';

      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-hotlists.js";
      script.type = "text/javascript";
      script.async = true;
      script.innerHTML = `
        {
          "exchange": "IDX",
          "colorTheme": "light",
          "dateRange": "1D",
          "showChart": true,
          "locale": "id",
          "largeChartUrl": "",
          "isTransparent": false,
          "showSymbolLogo": true,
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
          "width": "100%",
          "height": "550"
        }`;
      
      container.current.appendChild(script);
    },
    []
  );

  return (
    <div className="tradingview-widget-container" ref={container} style={{ width: '100%', maxWidth: '400px', height: '550px' }}>
      <div className="tradingview-widget-container__widget"></div>
      <div className="tradingview-widget-copyright" style={{fontSize: '13px', lineHeight: '32px', textAlign: 'center', verticalAlign: 'middle', fontFamily: 'Inter, sans-serif', color: '#9DB2BD'}}>
        <a href="https://www.tradingview.com/" rel="noopener nofollow" target="_blank" style={{color: '#9DB2BD', textDecoration: 'none'}}>
          <span className="blue-text">Data pasar oleh TradingView</span>
        </a>
      </div>
    </div>
  );
}

export default memo(TradingViewWidget);
