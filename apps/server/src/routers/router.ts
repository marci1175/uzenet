import express from "express";
import cors from "cors";

// Import all of the sub routers
import accountMgmt from "./account-management.js";
import messageMgmt from "./messages.js";

// Create main router instance
const routerMain: express.Router = express.Router();

// Add the subrouters
routerMain.use("/v1/account", cors(), accountMgmt);
routerMain.use("/v1/messages", messageMgmt);

export default routerMain;