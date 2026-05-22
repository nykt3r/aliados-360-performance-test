import { check } from "k6";
import { getUserByEmail } from "../../../services/users.service.js";
import { safeParse } from "../../../helpers/response.helper.js";
import { getUserByEmailPayload } from "../../../payloads/users.payload.js";

export function getUserByEmailSmoke() {
  const email = getUserByEmailPayload.existingUser.email;
  const response = getUserByEmail(email);
  const body = safeParse(response.body);

  check(response, {
    "GET USER BY EMAIL - status is 200": (r) => r.status === 200,

    "GET USER BY EMAIL - response time < 1000ms": (r) =>
      r.timings.duration < 1000,

    "GET USER BY EMAIL - returns correct email": () => body.email === email,
  });
}
