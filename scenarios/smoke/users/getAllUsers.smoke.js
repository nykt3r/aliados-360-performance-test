import { check } from "k6";
import { getAllUsers } from "../../../services/users.service.js";
import { safeParse } from "../../../helpers/response.helper.js";

export function getAllUsersSmoke(token) {
  const response = getAllUsers(token);
  const body = safeParse(response.body);

  check(response, {
    "GET ALL USERS - status is 200": (r) => r.status === 200,

    "GET ALL USERS - response time < 1000ms": (r) => r.timings.duration < 1000,

    "GET ALL USERS - body is array": () => Array.isArray(body),
  });
}
