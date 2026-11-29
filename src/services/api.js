export const API_CARRO = "http://localhost:8080";
export const API_USUARIO = "http://localhost:8081";
export const API_ADM = "http://localhost:8082";
export const API_CONTABILIDADE = "http://localhost:8083";
export const API_TESTDRIVE = "http://localhost:8084";
export const API_VENDAS = "http://localhost:8085";

export function authHeaders(isJson = true) {
  const headers = {};
  const token = localStorage.getItem("jwt_token");
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  if (isJson) {
    headers["Content-Type"] = "application/json";
  }
  return headers;
}