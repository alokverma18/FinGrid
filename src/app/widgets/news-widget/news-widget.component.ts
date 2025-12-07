import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { YahooFinanceService } from '../../services/yahoo-finance.service';

@Component({
  selector: 'app-news-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news-widget.component.html',
  styleUrl: './news-widget.component.css'
})
export class NewsWidgetComponent implements OnInit, OnDestroy {
  @Input() symbol: string = 'AAPL';

  news: any[] = [];
  loading = true;
  error: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(private yahooFinanceService: YahooFinanceService) {}

  ngOnInit(): void {
    this.loadNews();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadNews(): void {
    this.loading = true;
    this.error = null;

    this.yahooFinanceService.getNews(this.symbol)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (items: any[]) => {
          this.news = items.slice(0, 10);
          this.loading = false;
          if (this.news.length === 0) {
            this.error = 'No news articles found';
          }
        },
        error: (err: any) => {
          this.error = 'Error loading news';
          this.loading = false;
          console.error('News load error:', err);
        }
      });
  }

  openArticle(url: string): void {
    window.open(url, '_blank');
  }

  refresh(): void {
    this.loadNews();
  }
}
