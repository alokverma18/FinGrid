import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { YahooFinanceService } from '../../services/yahoo-finance.service';
import { ChartDataPoint } from '../../shared/models/finance.models';

@Component({
  selector: 'app-price-history-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './price-history-widget.component.html',
  styleUrl: './price-history-widget.component.css'
})
export class PriceHistoryWidgetComponent implements OnInit, OnDestroy {
  @Input() symbol: string = 'AAPL';

  chartData: ChartDataPoint[] = [];
  loading = true;
  error: string | null = null;
  selectedRange: string = '1mo';
  timeRanges = ['1D', '5D', '1M', '3M', '6M', '1Y', '5Y'];

  private destroy$ = new Subject<void>();

  constructor(private yahooFinanceService: YahooFinanceService) {}

  ngOnInit(): void {
    this.loadChartData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadChartData(): void {
    this.loading = true;
    this.error = null;

    this.yahooFinanceService.getChartData(this.symbol, this.selectedRange as any, '1d')
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: ChartDataPoint[]) => {
          this.chartData = data;
          this.loading = false;
          if (data.length === 0) {
            this.error = 'No chart data available';
          }
        },
        error: (err: any) => {
          this.error = 'Error loading chart data';
          this.loading = false;
          console.error('Chart data error:', err);
        }
      });
  }

  selectRange(range: string): void {
    this.selectedRange = range.toLowerCase();
    this.loadChartData();
  }

  getLatestPrice(): number {
    return this.chartData.length > 0 ? this.chartData[this.chartData.length - 1].close : 0;
  }

  getHighLow(): { high: number; low: number } {
    if (this.chartData.length === 0) return { high: 0, low: 0 };
    const highs = this.chartData.map(d => d.high);
    const lows = this.chartData.map(d => d.low);
    return {
      high: Math.max(...highs),
      low: Math.min(...lows)
    };
  }

  getTotalVolume(): number {
    return this.chartData.reduce((sum, d) => sum + d.volume, 0);
  }

  formatPrice(price: number): string {
    return this.yahooFinanceService.formatCurrency(price);
  }

  formatVolume(volume: number): string {
    return this.yahooFinanceService.formatLargeNumber(volume);
  }
}
