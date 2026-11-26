import ProjectBriefView from '@/components/ProjectBriefView';

interface ContactPageProps {
  searchParams: Promise<{
    ref?: string;
  }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  return <ProjectBriefView mode="contact" initialRef={params.ref ?? ''} />;
}
