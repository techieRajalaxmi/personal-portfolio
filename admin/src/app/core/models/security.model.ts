export interface Permission {
  id?: number;
  permissionName: string;
  description?: string;
}

export interface Payment {
  id?: number;
  reference?: string;
  provider?: string;
  status?: string;
  currency?: string;
  amount?: number;
  createdAt?: string;
}

export interface UISettings {
  id?: number;
  theme: string;
  animationsEnabled: boolean;
  layout: string;
  navbarStyle: string;
  sidebarStyle: string;
  footerStyle: string;
  buttonStyle: string;
}
