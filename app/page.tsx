import { HomeClient } from "@/components/HomeClient";
import { curatedCollections, gameCatalog } from "@/lib/data";

export default function HomePage() {
  return <HomeClient games={gameCatalog} collections={curatedCollections} />;
}
