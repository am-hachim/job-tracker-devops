import assert from "node:assert/strict";
import { describe, it } from "node:test";
import request from "supertest";
import app from "../src/app.js";

describe("API routes", () => {
  it("returns a healthy status", async () => {
    const response = await request(app).get("/health");

    assert.equal(response.status, 200);
    assert.deepEqual(response.body, { status: "ok" });
  });

  it("returns an empty list of jobs", async () => {
    const response = await request(app).get("/api/jobs");

    assert.equal(response.status, 500);
    assert.deepEqual(response.body, []);
  });
});
