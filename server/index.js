import express from "express";
import cors from "cors";
import personRoutes from "./routes/personRoutes.js";
import caseRoutes from "./routes/caseRoutes.js";
import personCaseRoutes from "./routes/personCaseRoutes.js";
import db from "./models/index.js";

const app = express();
const PORT = process.env.PORT || 3000;




app.use(express.json());
app.use(cors());

app.use((req, res, next) => {
  console.log('INCOMING:', req.method, req.path);
  req.user = { id: 1, role: "admin" }; // admin أو user
  next();
});

app.use("/persons", personRoutes);
app.use("/cases", caseRoutes);
app.use("/person-cases", personCaseRoutes);

// temporary debug route to list registered routes
app.get('/__routes', (req, res) => {
  const stack = (app._router && app._router.stack) ? app._router.stack : [];
  const routes = stack
    .filter((r) => r.route)
    .map((r) => ({ path: r.route.path, methods: Object.keys(r.route.methods) }));
  res.json(routes);
});


async function startServer() {
  try {
    await db.mongoose.connect(db.url);
    console.log("MongoDB connected successfully!");

    app.listen(PORT, "0.0.0.0", () =>
      console.log(`Server running on port ${PORT}`)
    );
  } catch (error) {
    console.error("Failed to start server:", error);
  }
}

startServer();

startServer();