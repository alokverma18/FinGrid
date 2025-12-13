# LEARN FinGrid

## Dashboard basics
- **Drag widgets:** Click and drag the widget header (title bar) to reposition widgets on the dashboard.
- **Resize widgets:** Hover over widget edges and corners to reveal resize handles; drag to adjust size.
- Layout changes persist automatically in browser storage.
- Use **Refresh All** to reload widget data and **Reset Layout** to clear saved positions.
- Remove a widget with ✕; reset the layout to bring the default set back.

## Widgets at a glance
- **Live Price:** latest quote and day change for the selected symbol.
- **Price History:** recent trend with charted highs, lows, and closes.
- **Volume:** daily volume snapshot for the active ticker.
- **Comparison:** side-by-side performance for AAPL, MSFT, and TSLA over the past year.
- **Financials:** quick view of highs, lows, and aggregate volume from quote data.
- **News:** placeholder headlines tied to the chosen ticker.
- **Market Movers:** snapshot of several large-cap tickers.

## Data flow
- Market data is fetched via a proxy configured in `proxy.conf.json` that routes `/api/yahoo` requests to Yahoo Finance.
- Layout state is stored under `fingrid-dashboard-layout` in `localStorage`.
- When pointing the proxy to external providers, follow their rate limits and terms of service.

## Customize it
- Adjust default symbols or grid positions in `src/app/dashboard/dashboard.component.ts`.
- Tweak refresh intervals or symbol inputs within each widget component if you need different timing.
