import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, interval } from 'rxjs';
import { takeUntil, startWith, switchMap } from 'rxjs/operators';
import { YahooFinanceService } from '../../services/yahoo-finance.service';
import { QuoteData } from '../../shared/models/finance.models';

@Component({
  selector: 'app-live-price-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './live-price-widget.component.html',
  styleUrl: './live-price-widget.component.css'
})
export class LivePriceWidgetComponent implements OnInit, OnDestroy {
  @Input() symbol: string = 'AAPL';
  @Input() refreshInterval: number = 30000;

  quote: QuoteData | null = null;
  loading = true;
  error: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(private yahooFinanceService: YahooFinanceService) {}

  ngOnInit(): void {
    this.loadQuote();
    this.setupAutoRefresh();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadQuote(): void {
    this.loading = true;
    this.yahooFinanceService.getQuote(this.symbol)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: QuoteData | null) => {
          this.quote = data;
          this.loading = false;
          if (!data) {
            this.error = `Failed to load quote for ${this.symbol}`;
          }
        },
        error: (err: any) => {
          this.error = 'Error loading quote data';
          this.loading = false;
          console.error('Quote load error:', err);
        }
      });
  }

  private setupAutoRefresh(): void {
    interval(this.refreshInterval)
      .pipe(
        startWith(0),
        switchMap(() => this.yahooFinanceService.getQuote(this.symbol)),
        takeUntil(this.destroy$)
      )
      .subscribe((data: QuoteData | null) => {
        if (data) {
          this.quote = data;
          this.error = null;
        }
      });
  }

  getChangeClass(): string {
    if (!this.quote) return '';
    return this.quote.regularMarketChange >= 0 ? 'positive' : 'negative';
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
    this.loadQuote();
  }
}
