import express from "express";
export const accountMgmtEndpoint: express.Router = express.Router();

accountMgmtEndpoint.post("/register", (req, res) => {
    res.json({ status: "registered" });
});

accountMgmtEndpoint.post("/login", (req, res) => {
    res.json({ status: "logged in" });
});

accountMgmtEndpoint.post("/logout", (req, res) => {
    res.json({ status: "logged out" });
});

export default accountMgmtEndpoint;