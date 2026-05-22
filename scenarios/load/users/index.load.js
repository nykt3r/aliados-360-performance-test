import { sleep } from "k6";
import { baseThresholds } from "../../../config/base.config.js";
import { getAccessToken } from "../../../helpers/auth.helper.js";
import { getAllUsersLoad } from "./getAllUsers.load.js";
import { getUserByEmailLoad } from "./getUserByEmail.load.js";
import { registerUserLoad } from "./registerUser.load.js";
import { loginUserLoad } from "./loginUser.load.js";

export const options = {
  thresholds: {
    ...baseThresholds,
    http_req_duration: ["p(95)<800"],
  },

  stages: [
    { duration: "20s", target: 10 },
    { duration: "1m", target: 10 },
    { duration: "20s", target: 30 },
    { duration: "1m", target: 30 },
    { duration: "20s", target: 0 },
  ],

  tags: {
    service: "users",
    type: "load",
  },
};

export function setup() {
  const token = getAccessToken();
  return { token };
}

export default function (data) {
  const rand = Math.random();

  // 🔵 40% GET ALL USERS
  if (rand < 0.4) {
    getAllUsersLoad(data.token);
  }

  // 🟢 30% GET USER BY EMAIL
  else if (rand < 0.7) {
    getUserByEmailLoad();
  }

  // 🟡 20% LOGIN
  else if (rand < 0.9) {
    loginUserLoad();
  }

  // 🔴 10% REGISTER
  else {
    registerUserLoad();
  }

  sleep(Math.random() * 1);
}
