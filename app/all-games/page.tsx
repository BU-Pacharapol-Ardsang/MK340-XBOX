import { AllGamesClient } from "@/components/AllGamesClient";
import { gameCatalog } from "@/lib/data";

export const metadata = {
  title: "All Games | NextPlay UX Workshop"
};

export default function AllGamesPage() {
  return <AllGamesClient games={gameCatalog} />;
}
