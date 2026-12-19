import React from 'react';
import ProjectsSection from '@/components/ProjectsSection';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Projects',
  description:
    'Selected work by Amrit Raj: Shree Ram Hardware, BharatYatra, fieldOps, Tozo, leetCompiler, Samadhan Setu Mobile and India Post PIN Explorer.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <div className="pt-12">
      <ProjectsSection headingAs="h1" />
    </div>
  );
}
