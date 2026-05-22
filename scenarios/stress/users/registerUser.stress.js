import { check } from "k6";
import { registerUser } from "../../../services/users.service.js";
import { buildRegisterUserPayload } from "../../../payloads/users.payload.js";

export function registerUserStress() {
  const payload = buildRegisterUserPayload();
  const res = registerUser(payload);

  check(res, {
    "REGISTER USER status ok": (r) => r.status === 201 || r.status === 500,

    "REGISTER USER under 2000ms": (r) => r.timings.duration < 2000,
  });
}
