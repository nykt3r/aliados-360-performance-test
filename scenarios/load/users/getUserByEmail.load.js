import { check } from "k6";
import { getUserByEmail } from "../../../services/users.service.js";
import { safeParse } from "../../../helpers/response.helper.js";
import { getUserByEmailPayload } from "../../../payloads/users.payload.js";

export function getUserByEmailLoad() {
  const email = getUserByEmailPayload.existingUser.email;
  const res = getUserByEmail(email);
  const body = safeParse(res.body);

  check(res, {
    "GET USER BY EMAIL - status is 200": (r) => r.status === 200,

    "GET USER BY EMAIL - response time < 1000ms": (r) =>
      r.timings.duration < 1000,

    "GET USER BY EMAIL - returns correct email": () => body.email === email,
  });
}
