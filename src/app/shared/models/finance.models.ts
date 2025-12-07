// Finance API Response Models and Interfaces

export interface QuoteData {
  symbol: string;
  regularMarketPrice: number;
  regularMarketChange: number;
  regularMarketChangePercent: number;
  regularMarketDayHigh: number;
  regularMarketDayLow: number;
  regularMarketVolume: number;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
  marketCap: number;
  trailingPE: number;
  currency: string;
}

export interface QuoteResponse {
  quoteResponse: {
    result: QuoteData[];
    error: null | string;
  };
}

export interface ChartDataPoint {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  adjclose: number;
}

export interface ChartData {
  chart: {
    result: [{
      meta: {
        currency: string;
        symbol: string;
        regularMarketPrice: number;
        previousClose: number;
      };
      timestamp: number[];
      indicators: {
        quote: [{
          close: number[];
          high: number[];
          low: number[];
          open: number[];
          volume: number[];
        }];
      };
    }];
    error: null | string;
  };
}

export interface FinancialData {
  quoteSummary: {
    result: [{
      financialData: {
        totalRevenue: { raw: number; fmt: string };
        totalDebt: { raw: number; fmt: string };
        totalCash: { raw: number; fmt: string };
        operatingCashflow: { raw: number; fmt: string };
        freeCashflow: { raw: number; fmt: string };
        profitMargins: { raw: number; fmt: string };
        operatingMargins: { raw: number; fmt: string };
        grossMargins: { raw: number; fmt: string };
        ebitdaMargins: { raw: number; fmt: string };
        returnOnAssets: { raw: number; fmt: string };
        returnOnEquity: { raw: number; fmt: string };
        earningsGrowth: { raw: number; fmt: string };
        revenueGrowth: { raw: number; fmt: string };
        currentPrice: { raw: number; fmt: string };
        targetHighPrice: { raw: number; fmt: string };
        targetLowPrice: { raw: number; fmt: string };
        targetMeanPrice: { raw: number; fmt: string };
        targetMedianPrice: { raw: number; fmt: string };
        recommendationKey: string;
        numberOfAnalysts: number;
      };
    }];
    error: null | string;
  };
}

export interface NewsItem {
  uuid: string;
  title: string;
  publisher: string;
  link: string;
  source: string;
}

export interface NewsResponse {
  news: NewsItem[];
}

export interface SearchResult {
  news: NewsItem[];
}

export interface DashboardWidget {
  id: string;
  x: number;
  y: number;
  cols: number;
  rows: number;
  type: 'live-price' | 'price-history' | 'volume' | 'comparison' | 'financials' | 'news' | 'market-movers';
  symbol?: string;
  title: string;
  refreshInterval?: number;
}

export interface GridsterConfig {
  gridType: 'fit' | 'scrollVertical' | 'scrollHorizontal' | 'fixed' | 'verticalFixed' | 'horizontalFixed';
  compactType: 'compactUp' | 'compactLeft' | 'compactUp&Left' | 'compactLeft&Up' | 'none';
  margin: number;
  outerMargin: boolean;
  outerMarginTop: number;
  outerMarginRight: number;
  outerMarginBottom: number;
  outerMarginLeft: number;
  mobileBreakpoint: number;
  minCols: number;
  maxCols: number;
  minRows: number;
  maxRows: number;
  maxItemCols: number;
  maxItemRows: number;
  defaultItemCols: number;
  defaultItemRows: number;
  fixedColWidth: number;
  fixedRowHeight: number;
  keepFixedHeightInMobile: boolean;
  keepFixedWidthInMobile: boolean;
  scrollSensitivity: number;
  scrollSpeed: number;
  enableEmptyCellClick: boolean;
  enableOmitEmpty: boolean;
  enableAutoPosition: boolean;
  enableAutoResize: boolean;
  enableMobileBreakpoint: boolean;
  pushItems: boolean;
  disablePushOnDrag: boolean;
  disablePushOnResize: boolean;
  pushDirections: { left: boolean; right: boolean; top: boolean; bottom: boolean };
  strictColNumber: boolean;
  strictRowNumber: boolean;
  isDraggable: boolean;
  isResizable: boolean;
  isMobile: boolean;
  itemChangeCallback: Function;
  itemResizeCallback: Function;
}
