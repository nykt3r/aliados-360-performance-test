import { check } from "k6";
import { registerUser } from "../../../services/users.service.js";
import { buildRegisterUserPayload } from "../../../payloads/users.payload.js";
import { safeParse } from "../../../helpers/response.helper.js";

export function registerUserLoad() {
  const payload = buildRegisterUserPayload();
  const res = registerUser(payload);
  const body = safeParse(res.body);

  check(res, {
    "REGISTER USER - status is 201": (r) => r.status === 201,

    "REGISTER USER - response time < 1200ms": (r) => r.timings.duration < 1200,

    "REGISTER USER - returns a message": () => body.message !== undefined,
  });
}
