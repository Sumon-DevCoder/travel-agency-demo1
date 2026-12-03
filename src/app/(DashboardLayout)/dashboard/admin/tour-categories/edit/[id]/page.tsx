import { demoStaticIds } from "@/data/demoApiHandler";
import ClientPage from "./ClientPage";

export function generateStaticParams() {
  return demoStaticIds.tourCategories.map((id) => ({ id }));
}

export default function Page() {
  return <ClientPage />;
}
