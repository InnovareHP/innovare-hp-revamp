import PayPage from "@/components/PayPage/PayPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Make a Payment | Innovare HP",
  robots: { index: false, follow: false },
};

const page = () => <PayPage />;

export default page;
