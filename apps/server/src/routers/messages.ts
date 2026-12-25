import express from "express";
export const messageMgmt: express.Router = express.Router();

// Ingest messages sent through the post request
messageMgmt.post("/", (req, res) => {
    res.json({ status: "received" });
});

// Send messages that have been requested
messageMgmt.get("/", (req, res) => {
    res.json({ status: "sent" });
});

// Send back the available channels to the user
messageMgmt.get("/channels", (req, res) => {
    res.json({ status: "channels available" });
});

export default messageMgmt;