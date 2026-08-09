import api from "./api";

export const getContacts = async () => {
  const response = await api.get("/contact");
  return response.data;
};

export const addContact = async (contactData) => {
  const response = await api.post("/contact/add", contactData);
  return response.data;
};

export const updateContact = async (contactId, contactData) => {
  const response = await api.put(`/contact/${contactId}`, contactData);
  return response.data;
};

export const deleteContact = async (contactId) => {
  const response = await api.delete(`/contact/${contactId}`);
  return response.data;
};

export const getTelegramLink = async (contactId) => {
  const response = await api.post(`/contact/${contactId}/telegram-link`);
  return response.data;
};

export const getTelegramStatus = async (contactId) => {
  const response = await api.get(`/contact/${contactId}/telegram-status`);
  return response.data;
};

export const disconnectTelegram = async (contactId) => {
  const response = await api.delete(`/contact/${contactId}/telegram`);
  return response.data;
};