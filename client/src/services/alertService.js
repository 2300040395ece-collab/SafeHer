import api from "./api";

export const sendSOS = async (location) => {
  const response = await api.post("/alert/send", location);
  return response.data;
};

export const getAlertHistory = async () => {
  const response = await api.get("/alert/history");
  return response.data;
};