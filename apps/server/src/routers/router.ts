import express from "express";
// Import all of the sub routers
import accountMgmtEndpoint from "./account-management.js";

// Create main router instance
const routerMain: express.Router = express.Router();

// Add the subrouters
routerMain.use("/api/v1/account", accountMgmtEndpoint);

export default routerMain;