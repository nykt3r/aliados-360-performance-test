import http from "k6/http";
import { config } from "../config/env.js";

const version = "/v1";

export function login(payload) {
  return http.post(
    `${config.BASE_URL}${version}/users/login`,
    JSON.stringify(payload),
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
}
