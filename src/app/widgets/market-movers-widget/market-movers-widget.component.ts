import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { YahooFinanceService } from '../../services/yahoo-finance.service';
import { QuoteData } from '../../shared/models/finance.models';

@Component({
  selector: 'app-market-movers-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './market-movers-widget.component.html',
  styleUrl: './market-movers-widget.component.css'
})
export class MarketMoversWidgetComponent implements OnInit, OnDestroy {
  quotes: QuoteData[] = [];
  gainers: QuoteData[] = [];
  losers: QuoteData[] = [];
  loading = true;
  error: string | null = null;
  showGainers = true;

  private destroy$ = new Subject<void>();

  constructor(private yahooFinanceService: YahooFinanceService) {}

  ngOnInit(): void {
    this.loadMarketMovers();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadMarketMovers(): void {
    this.loading = true;
    this.error = null;

    this.yahooFinanceService.getMarketMovers()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (quotes: QuoteData[]) => {
          this.quotes = quotes;
          this.categorizeMovers();
          this.loading = false;
        },
        error: (err: any) => {
          this.error = 'Error loading market movers';
          this.loading = false;
          console.error('Market movers error:', err);
        }
      });
  }

  private categorizeMovers(): void {
    this.gainers = this.quotes
      .filter(q => q.regularMarketChange >= 0)
      .sort((a, b) => b.regularMarketChangePercent - a.regularMarketChangePercent)
      .slice(0, 5);

    this.losers = this.quotes
      .filter(q => q.regularMarketChange < 0)
      .sort((a, b) => a.regularMarketChangePercent - b.regularMarketChangePercent)
      .slice(0, 5);
  }

  getChangeClass(change: number): string {
    return change >= 0 ? 'positive' : 'negative';
  }

  formatPrice(price: number): string {
    return this.yahooFinanceService.formatCurrency(price);
  }

  formatChange(change: number): string {
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(2)}`;
  }

  formatChangePercent(percent: number): string {
    const sign = percent >= 0 ? '+' : '';
    return `${sign}${percent.toFixed(2)}%`;
  }

  refresh(): void {
    this.loadMarketMovers();
  }
}
