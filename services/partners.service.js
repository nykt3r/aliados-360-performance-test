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

export function getAllPartners() {
  return http.get(`${config.BASE_URL}${version}/partners`, buildHeaders());
}

export function getPartnerById(id) {
  return http.get(
    `${config.BASE_URL}${version}/partners/${id}`,
    buildHeaders(),
  );
}

export function createPartner(payload, token) {
  return http.post(
    `${config.BASE_URL}${version}/partners`,
    JSON.stringify(payload),
    buildHeaders(token),
  );
}

export function updatePartner(id, payload, token) {
  return http.patch(
    `${config.BASE_URL}${version}/partners/${id}`,
    JSON.stringify(payload),
    buildHeaders(token),
  );
}
