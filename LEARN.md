# LEARN — FinGrid

## Dashboard basics
- **Drag widgets:** Click and drag the widget header to reposition it.
- **Resize widgets:** Hover over widget edges or corners to reveal resize handles.
- Layout changes persist automatically in browser storage.
- Use **Refresh All** to reload widget data.
- Use **Reset Layout** to clear saved positions and restore defaults.
- Remove a widget using ✕; reset the layout to bring it back.

## Widgets at a glance
- **Live Price:** latest price and day change for the selected symbol.
- **Price History:** recent trend with charted highs, lows, and closes.
- **Volume:** daily trading volume snapshot.
- **Comparison:** side-by-side performance for selected large-cap stocks.
- **Financials:** quick view of highs, lows, and aggregated volume.
- **News:** placeholder headlines tied to the active symbol.
- **Market Movers:** snapshot of selected major tickers.

## Data flow
- The project includes a simple Yahoo Finance API handler at `api/yahoo.js`.
- This API is experimental and may not work consistently in local development.
- Data loading issues are known and may be addressed in a future update.

## Customization
- Default symbols and grid layout can be adjusted in  
  `src/app/dashboard/dashboard.component.ts`.
- Widget refresh behavior and inputs can be customized within each widget component.
