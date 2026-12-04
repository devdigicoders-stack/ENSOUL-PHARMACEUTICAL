export type PageId = 'home' | 'about' | 'products' | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
  path: string;
}
