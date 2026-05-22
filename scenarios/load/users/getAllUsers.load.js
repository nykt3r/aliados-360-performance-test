import { check } from "k6";
import { getAllUsers } from "../../../services/users.service.js";
import { safeParse } from "../../../helpers/response.helper.js";

export function getAllUsersLoad(token) {
  const res = getAllUsers(token);
  const body = safeParse(res.body);

  check(res, {
    "GET ALL USERS - status is 200": (r) => r.status === 200,

    "GET ALL USERS - response time < 1000ms": (r) => r.timings.duration < 1000,

    "GET ALL USERS - body is array": () => Array.isArray(body),
  });
}
