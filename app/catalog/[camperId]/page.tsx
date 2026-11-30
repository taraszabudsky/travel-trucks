interface CamperPageProps {
  params: Promise<{
    camperId: string;
  }>;
}

export default async function CamperPage({
  params,
}: CamperPageProps) {
  const { camperId } = await params;

  return (
    <main>
      <h1>Camper Details</h1>
      <p>Camper ID: {camperId}</p>
    </main>
  );
}