import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LivePriceWidgetComponent } from '../widgets/live-price-widget/live-price-widget.component';
import { PriceHistoryWidgetComponent } from '../widgets/price-history-widget/price-history-widget.component';
import { VolumeWidgetComponent } from '../widgets/volume-widget/volume-widget.component';
import { ComparisonWidgetComponent } from '../widgets/comparison-widget/comparison-widget.component';
import { FinancialsWidgetComponent } from '../widgets/financials-widget/financials-widget.component';
import { NewsWidgetComponent } from '../widgets/news-widget/news-widget.component';
import { MarketMoversWidgetComponent } from '../widgets/market-movers-widget/market-movers-widget.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    LivePriceWidgetComponent,
    PriceHistoryWidgetComponent,
    VolumeWidgetComponent,
    ComparisonWidgetComponent,
    FinancialsWidgetComponent,
    NewsWidgetComponent,
    MarketMoversWidgetComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {
    console.log('Dashboard initialized');
  }

  refreshAllWidgets(): void {
    window.location.reload();
  }

  resetLayout(): void {
    if (confirm('Are you sure you want to reset the dashboard layout?')) {
      localStorage.removeItem('fingrid-dashboard-layout');
      window.location.reload();
    }
  }
}

