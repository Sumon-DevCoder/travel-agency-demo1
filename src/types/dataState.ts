import { ReactNode } from "react";

export interface DataStateProps {
  isLoading?: boolean;
  error?: any;
  isEmpty?: boolean;
  loadingText?: string;
  errorTitle?: string;
  errorMessage?: string;
  emptyTitle?: string;
  emptyMessage?: string;
  className?: string;
  sectionClassName?: string;
  children?: ReactNode;
  showSpinner?: boolean;
  variant?: "default" | "minimal" | "fullscreen";
}
