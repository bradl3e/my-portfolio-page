import { redirect } from "next/navigation";

// /lebenslauf allein hat keinen eigenen Inhalt und führt direkt zur ersten Station
export default function LebenslaufPage() {
  redirect("/lebenslauf/1");
}
