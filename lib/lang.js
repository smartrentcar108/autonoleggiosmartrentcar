import "server-only";
import { headers } from "next/headers";

export const getLang = async () => ((await headers()).get("x-lang") === "en" ? "en" : "it");
