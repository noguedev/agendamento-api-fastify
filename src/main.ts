import { app } from "./app.js";
import { env } from "./env/env.js";

app.listen({ port: env.PORT }, () => {
  console.log(`Server is working at //localhost:${env.PORT}`);
});
