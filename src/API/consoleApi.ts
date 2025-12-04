import axios from "axios";
import { Console } from "../types/Console";

const API_URL = process.env.REACT_APP_API_URL;

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

export const getConsoles = async () => {
  const response = await api.get("/VideoGameConsole");
  return response.data;
};

export const getConsoleById = async (id: number) => {
  const response = await api.get(`/VideoGameConsole/${id}`);
  return response.data;
};

export const createConsole = async (data: Console): Promise<void> => {
  await api.post("/VideoGameConsole", data);
};

export const updateConsole = async (data: Console): Promise<void> => {
  await api.put(`/VideoGameConsole/${data.id}`, data);
};

export const deleteConsole = async (id: number): Promise<void> => {
  await api.delete(`/VideoGameConsole/${id}`);
};
