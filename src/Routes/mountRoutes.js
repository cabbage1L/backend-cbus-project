import auth from "./auth.js";
import building from "./building.js";

export default function mountRoutes(app) {
  app.use("/api/auth", auth);
  app.use("/api/building", building);
}
