import { redirect } from "next/navigation";

export function GET() {
  const url = process.env.RESUME_URL?.trim();
  redirect(URL.canParse(url) && new URL(url).protocol === "https:" ? url : "/resume-01.pdf");
}
