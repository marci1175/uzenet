import { UserIdentificationSchema } from "common";
import express from "express";
import { create_user, login_user } from "./../services/db/user-management.js";
import { DBConnection } from "../data-source.js";
import { User } from "../entities/User.js";
export const accountMgmt: express.Router = express.Router();

accountMgmt.post("/register", async (req, res) => {
    // Parse the body of the request and get the expected user identification.    
    let userId = UserIdentificationSchema.parse(req.body);

    // Get databse repository
    let userRepository = DBConnection.getRepository(User);

    // Set the status code of the response
    return res.sendStatus(await create_user(userRepository, userId));
});

accountMgmt.post("/login", (req, res) => {
    // login_user();
    res.json({ status: "logged in" });
});

accountMgmt.post("/logout", (req, res) => {
    res.json({ status: "logged out" });
});

export default accountMgmt;