import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { YahooFinanceService } from '../../services/yahoo-finance.service';
import { QuoteData } from '../../shared/models/finance.models';

@Component({
  selector: 'app-financials-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './financials-widget.component.html',
  styleUrl: './financials-widget.component.css'
})
export class FinancialsWidgetComponent implements OnInit, OnDestroy {
  @Input() symbol: string = 'AAPL';

  quote: QuoteData | null = null;
  loading = true;
  error: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(private yahooFinanceService: YahooFinanceService) {}

  ngOnInit(): void {
    this.loadData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadData(): void {
    this.loading = true;
    this.error = null;

    this.yahooFinanceService.getQuote(this.symbol)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (quote: QuoteData | null) => {
          this.quote = quote;
          if (!quote) {
            this.error = `Failed to load data for ${this.symbol}`;
          }
          this.loading = false;
        },
        error: (err: any) => {
          this.error = 'Error loading financial data';
          this.loading = false;
          console.error('Financials load error:', err);
        }
      });
  }

  formatCurrency(value: number | null | undefined): string {
    if (!value) return 'N/A';
    return this.yahooFinanceService.formatCurrency(value);
  }

  formatLargeNumber(value: number | null | undefined): string {
    if (!value) return 'N/A';
    return this.yahooFinanceService.formatLargeNumber(value);
  }

  refresh(): void {
    this.loadData();
  }
}
