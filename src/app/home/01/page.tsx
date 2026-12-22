import { HomeV1View } from "@/sections/home/HomeV1View";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home 01: Selected Work",
  description: "Cinematic film production agency homepage focused on selected commissions.",
};

export default function Home01Page() {
  return <HomeV1View />;
}
