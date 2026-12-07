import { CaseStudy } from '@/components/case-study';
import { ECHARTING_CASE_STUDY as study } from '@/data/case-studies';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `${study.title} case study`,
  description: study.summary,
};

export default function Page() {
  return <CaseStudy study={study} />;
}
