import enUS from "./en-US";
import ptBR from "./pt-BR";
import { Content } from "./types";

const CONTENT: Record<string, Content> = {
  "pt-BR": ptBR,
  "en-US": enUS,
};

export function getContent(locale: string | undefined): Content {
  return CONTENT[locale ?? "pt-BR"] ?? ptBR;
}
