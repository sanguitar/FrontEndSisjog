import axios from "axios";
import { Console } from "../types/Console";

const API_URL = "https://localhost:44397/api/Consoles";
 // ou sua URL real da API

export const getConsoles = async (): Promise<Console[]> => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const deleteConsole = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

export const getConsoleById = async (id: number): Promise<Console> => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createConsole = async (data: Console): Promise<void> => {
  await axios.post(API_URL, data);
};

export const updateConsole = async (data: Console): Promise<void> => {
  await axios.put(`${API_URL}/${data.id}`, data);
};
