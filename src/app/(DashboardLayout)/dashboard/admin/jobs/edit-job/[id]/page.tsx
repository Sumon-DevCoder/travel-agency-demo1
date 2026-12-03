import { demoStaticIds } from "@/data/demoApiHandler";
import ClientPage from "./ClientPage";

export function generateStaticParams() {
  return demoStaticIds.jobs.map((id) => ({ id }));
}

export default function Page() {
  return <ClientPage />;
}
