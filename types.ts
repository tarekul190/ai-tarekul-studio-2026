export interface ProductImage {
  id: string;
  file: File;
  originalUrl: string;
  generatedUrl?: string;
  status: 'pending' | 'processing' | 'done' | 'error';
  error?: string;
}
