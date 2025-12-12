export type ViewState = 'settings' | 'privacy' | 'inquiry';

export interface ViewProps {
  onNavigate: (view: ViewState) => void;
}