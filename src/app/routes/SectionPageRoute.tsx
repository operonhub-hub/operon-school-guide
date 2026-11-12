import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { DocumentationLayout } from '@/components/layout/DocumentationLayout';
import { GuideSection } from '@/components/content/GuideSection';
import { documentationNavigationConfig } from '@/config/navigation';

export const SectionPageRoute: React.FC = () => {
  const { sectionId } = useParams<{ sectionId: string }>();

  const section = documentationNavigationConfig.sections.find(
    (s) => s.id === sectionId
  );

  if (!section) {
    return <Navigate to="/docs" replace />;
  }

  return (
    <DocumentationLayout>
      <GuideSection section={section} />
    </DocumentationLayout>
  );
};

export default SectionPageRoute;
