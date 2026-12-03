import { demoStaticIds } from "@/data/demoApiHandler";
import ClientPage from "./ClientPage";

export function generateStaticParams() {
  return demoStaticIds.policySlugs.map((slug) => ({ slug }));
}

export default function Page() {
  return <ClientPage />;
}
