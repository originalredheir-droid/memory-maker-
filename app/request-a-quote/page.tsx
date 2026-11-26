import ProjectBriefView from '@/components/ProjectBriefView';

interface RequestQuotePageProps {
  searchParams: Promise<{
    product?: string;
    ref?: string;
  }>;
}

export default async function RequestQuotePage({
  searchParams,
}: RequestQuotePageProps) {
  const params = await searchParams;
  return (
    <ProjectBriefView
      mode="quote"
      initialRef={params.product ?? params.ref ?? ''}
    />
  );
}
