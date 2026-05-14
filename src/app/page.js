import Link from "next/link";
import PionCalculator from "./components/PionCalculator";

export default function Home() {
  return (
    <div className="p-10">
      <h1 className="text-xl font-bold">PION Tool</h1>

      <Link href="/modules" className="text-blue-500 underline">
        Go to Module Management
      </Link>

      <PionCalculator />
    </div>
  );
}
