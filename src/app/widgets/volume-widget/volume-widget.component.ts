import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { YahooFinanceService } from '../../services/yahoo-finance.service';
import { ChartDataPoint } from '../../shared/models/finance.models';

@Component({
  selector: 'app-volume-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './volume-widget.component.html',
  styleUrl: './volume-widget.component.css'
})
export class VolumeWidgetComponent implements OnInit, OnDestroy {
  @Input() symbol: string = 'AAPL';

  chartData: ChartDataPoint[] = [];
  loading = true;
  error: string | null = null;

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

    this.yahooFinanceService.getChartData(this.symbol, '3mo', '1d')
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: ChartDataPoint[]) => {
          this.chartData = data;
          this.loading = false;
          if (data.length === 0) {
            this.error = 'No volume data available';
          }
        },
        error: (err: any) => {
          this.error = 'Error loading volume data';
          this.loading = false;
          console.error('Volume data error:', err);
        }
      });
  }

  getAverageVolume(): number {
    if (this.chartData.length === 0) return 0;
    const total = this.chartData.reduce((sum, d) => sum + d.volume, 0);
    return total / this.chartData.length;
  }

  getMaxVolume(): number {
    if (this.chartData.length === 0) return 0;
    return Math.max(...this.chartData.map(d => d.volume));
  }

  getTotalVolume(): number {
    return this.chartData.reduce((sum, d) => sum + d.volume, 0);
  }

  formatVolume(volume: number): string {
    return this.yahooFinanceService.formatLargeNumber(volume);
  }

  refresh(): void {
    this.loadChartData();
  }
}
