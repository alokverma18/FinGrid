import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent', () => {
  let component: DashboardComponent;

  beforeEach(() => {
    component = new DashboardComponent();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have draggable configuration with widget-header as drag handle', () => {
    expect(component.options.draggable).toBeDefined();
    expect(component.options.draggable?.enabled).toBe(true);
    expect(component.options.draggable?.dragHandleClass).toBe('widget-header');
  });

  it('should have resizable configuration with all handles enabled', () => {
    expect(component.options.resizable).toBeDefined();
    expect(component.options.resizable?.enabled).toBe(true);
    expect(component.options.resizable?.handles).toEqual({
      s: true,
      e: true,
      n: true,
      w: true,
      se: true,
      sw: true,
      ne: true,
      nw: true
    });
  });

  it('should initialize dashboard with default widgets', () => {
    expect(component.dashboard.length).toBeGreaterThan(0);
  });

  it('should save dashboard layout on item change', () => {
    spyOn(component, 'saveDashboardLayout');
    component.onItemChanged();
    expect(component.saveDashboardLayout).toHaveBeenCalled();
  });

  it('should save dashboard layout on item resize', () => {
    spyOn(component, 'saveDashboardLayout');
    component.onItemResized();
    expect(component.saveDashboardLayout).toHaveBeenCalled();
  });
});
