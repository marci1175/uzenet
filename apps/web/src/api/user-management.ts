import type { UserIdentification } from "common";
import type { HttpClient } from "./client";

export class accountApi {
    constructor(public client: HttpClient) {}

    async register(information: UserIdentification): Promise<Response> {
        return await this.client.post("/v1/account/register", information);
    }

    async login(information: UserIdentification): Promise<Response> {
        return await this.client.post("/v1/account/login", information);
    }

    async logout(): Promise<Response> {
        return await this.client.post("/v1/account/logout", {});
    }
}