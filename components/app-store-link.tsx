import { ArrowUpRight } from 'lucide-react';
import { APP_STORE_URL } from '@/lib/app-store';

export function AppStoreLink() {
  return (
    <a className="primary-cta" href={APP_STORE_URL}>
      Download on the App Store
      <ArrowUpRight size={20} aria-hidden="true" />
    </a>
  );
}
