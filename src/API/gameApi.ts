import axios from "axios";
import { Game } from "../types/Game";

const API_URL = "https://localhost:44397/api/Jogos";


export const getGames = async (): Promise<Game[]> => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getGameById = async (id: number): Promise<Game> => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createGame = async (data: Game): Promise<void> => {
  await axios.post(API_URL, data);
};

export const updateGame = async (data: Game): Promise<void> => {
  await axios.put(`${API_URL}/${data.id}`, data);
};

export const deleteGame = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

// Para popular o select de consoles no form de jogos
export const getConsoles = async () => {
  const response = await axios.get("https://localhost:7017/api/Consoles");
  return response.data;
};
