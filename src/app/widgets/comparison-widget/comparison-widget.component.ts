import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, forkJoin } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { YahooFinanceService } from '../../services/yahoo-finance.service';
import { ChartDataPoint } from '../../shared/models/finance.models';

@Component({
  selector: 'app-comparison-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './comparison-widget.component.html',
  styleUrl: './comparison-widget.component.css'
})
export class ComparisonWidgetComponent implements OnInit, OnDestroy {
  symbols = ['AAPL', 'MSFT', 'TSLA'];
  comparisonData: { [key: string]: ChartDataPoint[] } = {};
  loading = true;
  error: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(private yahooFinanceService: YahooFinanceService) {}

  ngOnInit(): void {
    this.loadComparisonData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadComparisonData(): void {
    this.loading = true;
    this.error = null;

    const chartRequests = this.symbols.map(symbol =>
      this.yahooFinanceService.getChartData(symbol, '1y', '1d')
    );

    forkJoin(chartRequests)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (results: ChartDataPoint[][]) => {
          this.symbols.forEach((symbol, index) => {
            this.comparisonData[symbol] = results[index];
          });
          this.loading = false;
          if (Object.keys(this.comparisonData).length === 0) {
            this.error = 'No comparison data available';
          }
        },
        error: (err: any) => {
          this.error = 'Error loading comparison data';
          this.loading = false;
          console.error('Comparison data error:', err);
        }
      });
  }

  getLatestPrice(symbol: string): number {
    const data = this.comparisonData[symbol];
    return data && data.length > 0 ? data[data.length - 1].close : 0;
  }

  getPriceChange(symbol: string): number {
    const data = this.comparisonData[symbol];
    if (!data || data.length < 2) return 0;
    return data[data.length - 1].close - data[0].close;
  }

  getPriceChangePercent(symbol: string): number {
    const data = this.comparisonData[symbol];
    if (!data || data.length < 2) return 0;
    const change = data[data.length - 1].close - data[0].close;
    return (change / data[0].close) * 100;
  }

  formatPrice(price: number): string {
    return this.yahooFinanceService.formatCurrency(price);
  }

  getChangeClass(symbol: string): string {
    return this.getPriceChange(symbol) >= 0 ? 'positive' : 'negative';
  }

  refresh(): void {
    this.loadComparisonData();
  }
}
