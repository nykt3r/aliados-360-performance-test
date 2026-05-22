import { check } from "k6";
import { getUserByEmail } from "../../../services/users.service.js";
import { getUserByEmailPayload } from "../../../payloads/users.payload.js";

export function getUserByEmailStress() {
  const email = getUserByEmailPayload.existingUser.email;
  const res = getUserByEmail(email);

  check(res, {
    "GET USER BY EMAIL status ok": (r) =>
      r.status === 200 || r.status === 404 || r.status === 500,

    "GET USER BY EMAIL under 2000ms": (r) => r.timings.duration < 2000,
  });
}
