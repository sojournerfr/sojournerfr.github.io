import cors from "@fastify/cors";
import Fastify from "fastify";

const portfolioUrl = process.env.PORTFOLIO_URL;
if (!portfolioUrl) {
  throw new Error("PORTFOLIO_URL is missing");
}

const app = Fastify({ logger: true });

await app.register(cors, { origin: new URL(portfolioUrl).origin });

app.get("/sojourner", async () => {
  return {
    rover: "Sojourner",
    mission: "Mars Pathfinder",
    site: "Ares Vallis, Mars",
    status: "Connected",
    time: new Date().toISOString(),
  };
});

await app.listen({ port: 3000, host: "0.0.0.0" });
