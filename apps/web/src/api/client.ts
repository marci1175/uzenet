export class HttpClient {
    public baseUrl: string;

    constructor (baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    async post(endpoint: string, request: unknown): Promise<Response> {
        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(request),
        });

        if (!response.ok)
            throw new Error(`HTTP ${response.status}`);

        return response;
    }
}