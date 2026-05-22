import { loginUser } from "../services/users.service.js";
import { loginUserPayload } from "../payloads/users.payload.js";

export function getAccessToken() {
  const response = loginUser(loginUserPayload.validCredentials);
  const body = JSON.parse(response.body);
  return body.token;
}
