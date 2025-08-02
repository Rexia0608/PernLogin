import express from "express";
import cors from "cors";
import router from "./routes/userRouter.js";
import dashboard from "../server/controller/UserDashboard.js";
import maintenanceMiddleware from "../server/middlewares/maintenanceMiddleware.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

app.use(maintenanceMiddleware);

// Your routes
app.use("/", router);
app.use("/auth", router);
app.use("/dashboard", dashboard);

app.listen(port, () => {
  console.log(`Server running in the port ${port}`);
});
