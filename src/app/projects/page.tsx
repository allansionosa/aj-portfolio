import { AdditionalWork, SelectedWork } from '@/components/selected-work';

export const metadata = {
  title: 'Projects',
  description: 'Selected E-Charting and WEBHIMS case studies, plus hospital and diagnostics websites.',
};

export default function Page() {
  return (
    <main className="space-y-16">
      <SelectedWork headingAs="h1" showMoreLink={false} />
      <AdditionalWork />
    </main>
  );
}
