import ClientPage from "./ClientPage";

// Demo mode has no visa bookings, so one placeholder page is pre-rendered.
export function generateStaticParams() {
  return [{ id: "demo" }];
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ClientPage params={{ id }} />;
}
