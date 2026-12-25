import express from "express";
export const accountMgmt: express.Router = express.Router();

accountMgmt.post("/register", (req, res) => {
    res.json({ status: "registered" });
});

accountMgmt.post("/login", (req, res) => {
    res.json({ status: "logged in" });
});

accountMgmt.post("/logout", (req, res) => {
    res.json({ status: "logged out" });
});

export default accountMgmt;