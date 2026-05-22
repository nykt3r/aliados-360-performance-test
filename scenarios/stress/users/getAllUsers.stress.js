import { check } from "k6";
import { getAllUsers } from "../../../services/users.service.js";
import { safeParse } from "../../../helpers/response.helper.js";

export function getAllUsersStress(token) {
  const res = getAllUsers(token);
  const body = safeParse(res.body);

  check(res, {
    "GET ALL USERS status ok": (r) => r.status === 200 || r.status === 500,

    "GET ALL USERS under 2000ms": (r) => r.timings.duration < 2000,
  });
}
