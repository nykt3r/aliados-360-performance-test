import { sleep, group } from "k6";
import { baseThresholds } from "../../../config/base.config.js";
import { getAccessToken } from "../../../helpers/auth.helper.js";
import { getAllUsersSmoke } from "./getAllUsers.smoke.js";
import { getUserByEmailSmoke } from "./getUserByEmail.smoke.js";
import { registerUserSmoke } from "./registerUser.smoke.js";
import { loginUserSmoke } from "./loginUser.smoke.js";

export const options = {
  vus: 1,
  iterations: 1,

  thresholds: baseThresholds,

  tags: {
    service: "users",
    type: "smoke",
  },
};

export function setup() {
  const token = getAccessToken();

  return { token };
}

export default function (data) {
  group("GET ALL USERS SMOKE", () => {
    getAllUsersSmoke(data.token);
  });

  sleep(1);

  group("GET USER BY EMAIL SMOKE", () => {
    getUserByEmailSmoke();
  });

  sleep(1);

  group("REGISTER USER SMOKE", () => {
    registerUserSmoke();
  });

  sleep(1);

  group("LOGIN USER SMOKE", () => {
    loginUserSmoke();
  });

  sleep(1);
}
