import { redirect } from "next/navigation";

// SEO dashboard removed; keep the old URL working.
const page = () => redirect("/admin/dashboard/contact");

export default page;
