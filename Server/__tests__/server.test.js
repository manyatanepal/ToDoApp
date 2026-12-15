const request = require("supertest");
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Server is running");
});

describe("Server Test", () => {
    test("GET / should return Server is running", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe("Server is running");
    });
});
