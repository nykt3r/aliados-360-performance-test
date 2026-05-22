import { check } from "k6";
import { loginUser } from "../../../services/users.service.js";
import { loginUserPayload } from "../../../payloads/users.payload.js";
import { safeParse } from "../../../helpers/response.helper.js";

export function loginUserLoad() {
  const payload = loginUserPayload.validCredentials;
  const res = loginUser(payload);
  const body = safeParse(res.body);

  check(res, {
    "LOGIN USER - status is 200": (r) => r.status === 200,

    "LOGIN USER - response time < 1200ms": (r) => r.timings.duration < 1200,

    "LOGIN USER - returns access token": () => body.token !== undefined,
  });
}
