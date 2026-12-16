import type { Metadata } from 'next';
import { NotFound } from '@/components/panionk/NotFound';
import { siteMeta } from '@/data/site';

export const metadata: Metadata = {
  title: `页面没找到 — ${siteMeta.name}`,
};

export default function NotFoundPage() {
  return <NotFound />;
}
