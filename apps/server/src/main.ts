import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./data-source.js";
import packageJson from "./../package.json" with { type: "json" };
import routerMain from "./routers/router.js";

async function main(): Promise<void> {
    const app: express.Express = express();
    const version = packageJson.version;
    const service = packageJson.name;

    AppDataSource.initialize().catch((err) => {
        console.log("failed to init DB connection:", err);
    }); 

    // Set the limit of the incoming requests
    app.use(
        express.json({
            limit: "16kb"
        })
    );

    // Mount account management router
    app.use(routerMain);
    
    // Basic status check, this can be requested by anyone
    app.get("/status", (req: express.Request, res: express.Response) => {
        res.status(200).json({
            status: 200,
            service,
            version,
            uptime: process.uptime()
        })
    });

    app.listen(3030, "0.0.0.0", () => {
        console.log("Listetning!");
    });
}

main()