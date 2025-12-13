import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, forkJoin, throwError } from 'rxjs';
import { map, catchError, timeout, retryWhen, delay, take } from 'rxjs/operators';

import {
  ChartData,
  ChartDataPoint,
  QuoteData
} from '../shared/models/finance.models';

@Injectable({
  providedIn: 'root'
})
export class YahooFinanceService {

  private readonly baseChartUrl = '/api/yahoo';
  private readonly requestTimeout = 15000;
  private readonly retryDelay = 2000;
  private readonly retryCount = 2;

  constructor(private http: HttpClient) {}

  // ================================
  //  GET CHART DATA
  // ================================
  getChartData(
    symbol: string,
    range: '1d' | '5d' | '1mo' | '3mo' | '6mo' | '1y' | '5y' | 'max' = '1mo',
    interval: '1m' | '5m' | '15m' | '30m' | '60m' | '1d' | '1wk' | '1mo' = '1d'
  ): Observable<ChartDataPoint[]> {

    const params = new HttpParams()
      .set('symbol', symbol)
      .set('range', range)
      .set('interval', interval);

    return this.http
      .get<ChartData>(`${this.baseChartUrl}`, { params })
      .pipe(
        timeout(this.requestTimeout),
        retryWhen(errors =>
          errors.pipe(
            delay(this.retryDelay),
            take(this.retryCount)
          )
        ),
        map(response => this.parseChartData(response)),
        catchError(err => {
          console.error('Chart data error for', symbol, ':', err);
          return of([]);
        })
      );
  }

  // ================================
  //  GET QUOTE FROM CHART DATA
  // ================================
  getQuote(symbol: string): Observable<QuoteData | null> {
    return this.getChartData(symbol, '1d', '1d').pipe(
      map(data => {
        if (!data || data.length === 0) return null;

        const latest = data[data.length - 1];
        const previous = data.length > 1 ? data[data.length - 2] : latest;

        const change = latest.close - previous.close;
        const changePercent = (change / previous.close) * 100;

        const highs = data.map(d => d.high);
        const lows = data.map(d => d.low);
        const volumes = data.map(d => d.volume);

        return {
          symbol: symbol,
          regularMarketPrice: latest.close,
          regularMarketChange: change,
          regularMarketChangePercent: changePercent,
          regularMarketDayHigh: Math.max(...highs),
          regularMarketDayLow: Math.min(...lows),
          regularMarketVolume: volumes.reduce((sum, v) => sum + v, 0),

          // These are "range high/low", not actual 52-week values
          fiftyTwoWeekHigh: Math.max(...highs),
          fiftyTwoWeekLow: Math.min(...lows),

          marketCap: 0,
          trailingPE: 0,
          currency: 'USD'
        };
      }),
      catchError(err => {
        console.error('Quote error for', symbol, ':', err);
        return of(null);
      })
    );
  }

  // ================================
  //  MULTIPLE QUOTES
  // ================================
  getMultipleQuotes(symbols: string[]): Observable<QuoteData[]> {
    if (!symbols || symbols.length === 0) return of([]);

    const requests = symbols.map(sym => this.getQuote(sym));

    return forkJoin(requests).pipe(
      map(results => results.filter((q): q is QuoteData => q !== null)),
      catchError(err => {
        console.error('Error getting multiple quotes:', err);
        return of([]);
      })
    );
  }

  // ================================
  //  MARKET MOVERS
  // ================================
  getMarketMovers(): Observable<QuoteData[]> {
    const symbols = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA'];
    return this.getMultipleQuotes(symbols);
  }

  // ================================
  //  MOCK NEWS DATA
  // ================================
  getNews(query: string): Observable<any[]> {
    return of([
      {
        uuid: '1',
        title: `Latest market update for ${query}`,
        publisher: 'Financial News',
        link: 'https://finance.yahoo.com',
        source: 'Yahoo Finance'
      },
      {
        uuid: '2',
        title: `${query} stock analysis and insights`,
        publisher: 'Market Analysis',
        link: 'https://finance.yahoo.com',
        source: 'Yahoo Finance'
      },
      {
        uuid: '3',
        title: `${query} quarterly earnings report`,
        publisher: 'Earnings Report',
        link: 'https://finance.yahoo.com',
        source: 'Yahoo Finance'
      }
    ]);
  }

  // ================================
  //  PARSE CHART DATA
  // ================================
  private parseChartData(response: ChartData): ChartDataPoint[] {
    try {
      const chart = response?.chart?.result?.[0];
      if (!chart || !chart.timestamp || !chart.indicators?.quote?.[0]) {
        console.warn('Invalid chart data structure:', response);
        return [];
      }

      const timestamps = chart.timestamp;
      const quotes = chart.indicators.quote[0];

      const data = timestamps.map((ts, index) => ({
        timestamp: ts,
        open: quotes.open?.[index] ?? 0,
        high: quotes.high?.[index] ?? 0,
        low: quotes.low?.[index] ?? 0,
        close: quotes.close?.[index] ?? 0,
        volume: quotes.volume?.[index] ?? 0,
        adjclose: quotes.close?.[index] ?? 0
      })).filter(p => p.close > 0);

      return data;
    } catch (err) {
      console.error('Error parsing chart data:', err);
      return [];
    }
  }

  // ================================
  //  UTIL METHODS
  // ================================
  formatCurrency(value: number, decimals: number = 2): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  }

  formatPercent(value: number, decimals: number = 2): string {
    return `${value.toFixed(decimals)}%`;
  }

  formatLargeNumber(value: number): string {
    if (!value) return '0';
    if (value >= 1e9) return (value / 1e9).toFixed(2) + 'B';
    if (value >= 1e6) return (value / 1e6).toFixed(2) + 'M';
    if (value >= 1e3) return (value / 1e3).toFixed(2) + 'K';
    return value.toFixed(2);
  }
}
