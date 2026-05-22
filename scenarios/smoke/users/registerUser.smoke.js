import { check } from "k6";
import { registerUser } from "../../../services/users.service.js";
import { buildRegisterUserPayload } from "../../../payloads/users.payload.js";
import { safeParse } from "../../../helpers/response.helper.js";

export function registerUserSmoke() {
  const payload = buildRegisterUserPayload();
  const response = registerUser(payload);
  const body = safeParse(response.body);

  check(response, {
    "REGISTER USER - status is 201": (r) => r.status === 201,

    "REGISTER USER - response time < 1000ms": (r) => r.timings.duration < 1000,

    "REGISTER USER - returns id": () => body.id !== undefined,
  });
}
