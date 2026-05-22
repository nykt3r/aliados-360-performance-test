import http from "k6/http";
import { config } from "../config/env.js";

const version = "/v1";

function buildHeaders(token) {
  return {
    headers: {
      "Content-Type": "application/json",
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
    },
  };
}

export function getAllUsers(token) {
  return http.get(`${config.BASE_URL}${version}/users`, buildHeaders(token));
}

// export function getUserById(id) {
//   return http.get(
//     `${config.BASE_URL}${version}/users/id/${id}`,
//     buildHeaders(),
//   );
// }

export function getUserByEmail(email) {
  return http.get(
    `${config.BASE_URL}${version}/users/email/${email}`,
    buildHeaders(),
  );
}

export function registerUser(payload) {
  return http.post(
    `${config.BASE_URL}${version}/users/register`,
    JSON.stringify(payload),
    buildHeaders(),
  );
}

export function loginUser(payload) {
  return http.post(
    `${config.BASE_URL}${version}/users/login`,
    JSON.stringify(payload),
    buildHeaders(),
  );
}
