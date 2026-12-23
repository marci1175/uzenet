import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./data-source.js";

async function main(): Promise<void> {
    const app: express.Express = express();
    
    AppDataSource.initialize().catch((err) => {
        console.log("failed to init DB:", err);
    });

    app.get("/status", (req: express.Request, res: express.Response) => {
        console.log(req.host);
        res.send("Hello!");
    });

    app.listen(3030, "0.0.0.0", () => {
        console.log("Listetning!");
    });
}

main()