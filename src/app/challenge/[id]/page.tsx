import { getChallenges } from "@/lib/challenges";
import ChallengePage from "./client";

export function generateStaticParams() {
  return getChallenges().map((c) => ({ id: c.id }));
}

export default function Page() {
  return <ChallengePage />;
}
