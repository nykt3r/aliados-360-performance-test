import { check } from "k6";
import { loginUser } from "../../../services/users.service.js";
import { loginUserPayload } from "../../../payloads/users.payload.js";
import { safeParse } from "../../../helpers/response.helper.js";

export function loginUserSmoke() {
  const payload = loginUserPayload.validCredentials;
  const response = loginUser(payload);
  const body = safeParse(response.body);

  check(response, {
    "LOGIN USER - status is 200": (r) => r.status === 200,

    "LOGIN USER - response time < 1000ms": (r) => r.timings.duration < 1000,

    "LOGIN USER - returns access token": () => body.token !== undefined,
  });
}
