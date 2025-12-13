import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {CommonModule} from '@angular/common';
import {Gridster, GridsterConfig, GridsterItem, GridsterItemConfig} from 'angular-gridster2';
import {LivePriceWidgetComponent} from '../widgets/live-price-widget/live-price-widget.component';
import {PriceHistoryWidgetComponent} from '../widgets/price-history-widget/price-history-widget.component';
import {VolumeWidgetComponent} from '../widgets/volume-widget/volume-widget.component';
import {ComparisonWidgetComponent} from '../widgets/comparison-widget/comparison-widget.component';
import {FinancialsWidgetComponent} from '../widgets/financials-widget/financials-widget.component';
import {NewsWidgetComponent} from '../widgets/news-widget/news-widget.component';
import {MarketMoversWidgetComponent} from '../widgets/market-movers-widget/market-movers-widget.component';

export interface WidgetItem extends GridsterItemConfig {
  id: string;
  type: string;
  symbol?: string;
  title?: string;
}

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
    MarketMoversWidgetComponent,
    Gridster,
    GridsterItem
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  encapsulation: ViewEncapsulation.Emulated
})
export class DashboardComponent implements OnInit {
  options: GridsterConfig = {
    displayGrid: 'none',
    gridType: 'scrollVertical',
    compactType: 'compact' as any,
    margin: 12,
    outerMargin: true,
    outerMarginTop: 12,
    outerMarginRight: 12,
    outerMarginBottom: 12,
    outerMarginLeft: 12,
    minCols: 4,
    maxCols: 12,
    minRows: 2,
    maxRows: 25,
    maxItemCols: 12,
    minItemCols: 1,
    maxItemRows: 25,
    minItemRows: 1,
    defaultItemCols: 2,
    defaultItemRows: 2,
    fixedColWidth: 100,
    fixedRowHeight: 100,
    keepFixedHeightInMobile: true,
    keepFixedWidthInMobile: true,
    scrollSensitivity: 10,
    scrollSpeed: 20,
    enableEmptyCellClick: false,
    enableOversroll: false,
    enableUndoRedo: false,
    enableTouchDrag: true,
    enableDrag: true,
    enableResize: true,
    enableDragDrop: true,
    resizableHandles: { s: true, e: true, n: true, w: true, se: true, sw: true, ne: true, nw: true },
    pushItems: true,
    disablePushOnDrag: false,
    disablePushOnResize: false,
    pushDirections: { north: true, east: true, south: true, west: true },
    swap: false,
    swapWhileDragging: false,
    pushResizeItems: false,
    displayGridBorder: false,
    disable: false,
    itemChangeCallback: () => this.onItemChanged(),
    itemResizeCallback: () => this.onItemResized(),
  };

  dashboard: WidgetItem[] = [];

  constructor() {
    this.initializeDashboard();
  }

  ngOnInit(): void {
    this.loadDashboardLayout();
  }

  initializeDashboard(): void {
    this.dashboard = [
      {
        id: 'aapl-price',
        type: 'live-price',
        symbol: 'AAPL',
        title: 'AAPL Price',
        x: 0,
        y: 0,
        cols: 2,
        rows: 2,
      },
      {
        id: 'msft-price',
        type: 'live-price',
        symbol: 'MSFT',
        title: 'MSFT Price',
        x: 2,
        y: 0,
        cols: 2,
        rows: 2,
      },
      {
        id: 'tsla-price',
        type: 'live-price',
        symbol: 'TSLA',
        title: 'TSLA Price',
        x: 4,
        y: 0,
        cols: 2,
        rows: 2,
      },
      {
        id: 'market-movers',
        type: 'market-movers',
        title: 'Market Movers',
        x: 6,
        y: 0,
        cols: 3,
        rows: 2,
      },
      {
        id: 'price-history',
        type: 'price-history',
        symbol: 'AAPL',
        title: 'Price History',
        x: 0,
        y: 2,
        cols: 6,
        rows: 3,
      },
      {
        id: 'comparison',
        type: 'comparison',
        title: 'Comparison',
        x: 6,
        y: 2,
        cols: 3,
        rows: 3,
      },
      {
        id: 'volume',
        type: 'volume',
        symbol: 'AAPL',
        title: 'Volume',
        x: 0,
        y: 5,
        cols: 2,
        rows: 2,
      },
      {
        id: 'financials',
        type: 'financials',
        symbol: 'AAPL',
        title: 'Financials',
        x: 2,
        y: 5,
        cols: 2,
        rows: 2,
      },
      {
        id: 'news',
        type: 'news',
        symbol: 'AAPL',
        title: 'News',
        x: 4,
        y: 5,
        cols: 2,
        rows: 2,
      },
    ];
  }

  loadDashboardLayout(): void {
    const savedLayout = localStorage.getItem('fingrid-dashboard-layout');
    if (savedLayout) {
      try {
        this.dashboard = JSON.parse(savedLayout);
      } catch (e) {
        console.error('Error loading saved layout:', e);
        this.initializeDashboard();
      }
    }
  }

  saveDashboardLayout(): void {
    localStorage.setItem('fingrid-dashboard-layout', JSON.stringify(this.dashboard));
  }

  onItemChanged(): void {
    this.saveDashboardLayout();
  }

  onItemResized(): void {
    this.saveDashboardLayout();
  }

  removeWidget(id: string): void {
    this.dashboard = this.dashboard.filter(item => item.id !== id);
    this.saveDashboardLayout();
  }

  refreshAllWidgets(): void {
    window.location.reload();
  }

  resetLayout(): void {
    if (confirm('Are you sure you want to reset the dashboard layout to defaults?')) {
      localStorage.removeItem('fingrid-dashboard-layout');
      this.dashboard = [];
      this.initializeDashboard();
      this.saveDashboardLayout();
    }
  }
}
