import { describe, it, expect } from "vitest";
import { validateContact, MESSAGE_MIN, MESSAGE_MAX } from "./validateContact";

describe("validateContact", () => {
  const good = {
    name: "Jane Doe",
    email: "jane@example.com",
    subject: "Hi",
    message: "I love my new puppy supplies!",
  };

  it("accepts a well-formed submission", () => {
    const { valid, errors } = validateContact(good);
    expect(valid).toBe(true);
    expect(errors).toEqual({});
  });

  it("trims whitespace into the returned data", () => {
    const { data } = validateContact({
      name: "  Jane  ",
      email: "  jane@example.com  ",
      message: "  a sufficiently long message  ",
    });
    expect(data.name).toBe("Jane");
    expect(data.email).toBe("jane@example.com");
  });

  it("requires a name", () => {
    const { valid, errors } = validateContact({ ...good, name: "   " });
    expect(valid).toBe(false);
    expect(errors.name).toBeTruthy();
  });

  it("rejects an invalid email", () => {
    expect(validateContact({ ...good, email: "not-an-email" }).errors.email).toBeTruthy();
    expect(validateContact({ ...good, email: "a@b.co" }).errors.email).toBeUndefined();
  });

  it("requires a minimum message length", () => {
    const short = "x".repeat(MESSAGE_MIN - 1);
    expect(validateContact({ ...good, message: short }).errors.message).toBeTruthy();
    const ok = "x".repeat(MESSAGE_MIN);
    expect(validateContact({ ...good, message: ok }).errors.message).toBeUndefined();
  });

  it("rejects an over-long message", () => {
    const tooLong = "x".repeat(MESSAGE_MAX + 1);
    expect(validateContact({ ...good, message: tooLong }).errors.message).toBeTruthy();
  });

  it("reports multiple errors at once", () => {
    const { valid, errors } = validateContact({ name: "", email: "bad", message: "hi" });
    expect(valid).toBe(false);
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });
});
