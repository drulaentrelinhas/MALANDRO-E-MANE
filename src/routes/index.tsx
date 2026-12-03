import { createFileRoute } from "@tanstack/react-router";
import { Game } from "../game/Game";

const TITLE = "Malandro & Mané — Portal Entrelinhas";
const DESCRIPTION =
  "Jogo retrô em pixel art do Portal Entrelinhas: comece a vida aos 18 anos e aprenda a não cair em golpes.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Game />;
}
