import axios from "axios";
import { Game } from "../types/Game";

const API_URL = process.env.REACT_APP_API_URL;

const api = axios.create({
  baseURL: API_URL,
});

export const getGames = async (): Promise<Game[]> => {
  const response = await api.get("/Jogos");
  return response.data;
};

export const getGameById = async (id: number): Promise<Game> => {
  const response = await api.get(`/Jogos/${id}`);
  return response.data;
};

export const createGame = async (data: Game): Promise<void> => {
  await api.post("/Jogos", data);
};

export const updateGame = async (data: Game): Promise<void> => {
  await api.put(`/Jogos/${data.id}`, data);
};

export const deleteGame = async (id: number): Promise<void> => {
  await api.delete(`/Jogos/${id}`);
};

export const getConsoles = async () => {
  const response = await api.get("/VideoGameConsole");
  return response.data;
};
