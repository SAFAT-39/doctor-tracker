import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../src/app.js";
import { connectDatabase } from "../src/config/db.js";
import { User } from "../src/modules/auth/user.model.js";
import { Doctor } from "../src/modules/doctors/doctor.model.js";
import { Patient } from "../src/modules/patients/patient.model.js";

const agent = request.agent(app);
const doctor = {
  name: "Dr. Karim Rahman",
  specialization: "Cardiology",
  hospital: "City General Hospital",
  phone: "+880 1700-000001",
  email: "Karim@Example.com",
};
const patient = {
  name: "Mitu Das",
  age: 30,
  gender: "Female",
  phone: "+880 1700-000002",
  condition: "Stable",
  admissionDate: "2026-03-10",
};
let doctorId = "";
let patientId = "";

beforeAll(async () => {
  await connectDatabase();
  await mongoose.connection.dropDatabase();
  await Promise.all([User.init(), Doctor.init(), Patient.init()]);
  await User.create({ email: "admin@example.com", passwordHash: await bcrypt.hash("correct-password", 4) });
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

describe("auth", () => {
  it("rejects requests without a session", async () => {
    await request(app).get("/api/doctors").expect(401);
    await request(app).get("/api/dashboard").expect(401);
  });

  it("rejects a wrong password", async () => {
    await request(app).post("/api/auth/login").send({ email: "admin@example.com", password: "nope" }).expect(401);
  });

  it("logs in with an httpOnly cookie", async () => {
    const res = await agent.post("/api/auth/login").send({ email: "admin@example.com", password: "correct-password" }).expect(200);
    expect(res.headers["set-cookie"]?.[0]).toContain("HttpOnly");
    await agent.get("/api/auth/me").expect(200);
  });
});

describe("doctors", () => {
  it("validates input", async () => {
    const res = await agent.post("/api/doctors").send({ name: "A" }).expect(400);
    expect(res.body.errors.length).toBeGreaterThan(1);
  });

  it("creates a doctor and rejects a duplicate email", async () => {
    const res = await agent.post("/api/doctors").send(doctor).expect(201);
    doctorId = res.body._id;
    expect(res.body.email).toBe("karim@example.com");
    expect(res.body).not.toHaveProperty("searchTokens");
    await agent.post("/api/doctors").send(doctor).expect(409);
  });

  it("searches by word prefix and filters", async () => {
    expect((await agent.get("/api/doctors?search=rah")).body.total).toBe(1);
    expect((await agent.get("/api/doctors?search=hman")).body.total).toBe(0);
    expect((await agent.get("/api/doctors?search=(")).body.total).toBe(0);
    expect((await agent.get("/api/doctors?specialization=Neurology")).body.total).toBe(0);
    expect((await agent.get("/api/doctors?page=2")).body.items).toHaveLength(0);
  });
});

describe("patients", () => {
  it("adds a patient under a doctor", async () => {
    const res = await agent.post(`/api/doctors/${doctorId}/patients`).send(patient).expect(201);
    patientId = res.body._id;
    expect((await agent.get(`/api/doctors/${doctorId}`)).body.patientCount).toBe(1);
  });

  it("filters by inclusive date and condition", async () => {
    expect((await agent.get("/api/patients?from=2026-03-10&to=2026-03-10")).body.total).toBe(1);
    expect((await agent.get("/api/patients?from=2026-03-11")).body.total).toBe(0);
    expect((await agent.get("/api/patients?condition=Critical")).body.total).toBe(0);
  });

  it("updates a patient and their search words", async () => {
    await agent.patch(`/api/patients/${patientId}`).send({ name: "Lamia Khan" }).expect(200);
    expect((await agent.get("/api/patients?search=lamia")).body.items[0].doctorId.name).toBe(doctor.name);
    await agent.patch(`/api/patients/${patientId}`).send({}).expect(400);
  });

  it("reports dashboard totals", async () => {
    const res = await agent.get("/api/dashboard").expect(200);
    expect(res.body).toMatchObject({ totalDoctors: 1, totalPatients: 1 });
    expect(res.body.patientsPerDoctor).toEqual([{ label: doctor.name, count: 1 }]);
    expect(res.body.admissionsByMonth).toHaveLength(12);
  });

  it("deletes a patient", async () => {
    await agent.delete(`/api/patients/${patientId}`).expect(204);
    await agent.delete(`/api/patients/${patientId}`).expect(404);
    await agent.delete("/api/patients/bad-id").expect(400);
  });
});
