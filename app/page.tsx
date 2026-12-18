import type { Metadata } from "next";
import ChatHome from "./ChatHome";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <ChatHome />;
}