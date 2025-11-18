import { Console } from "./Console";

export interface Game {
  id: number;
  nome: string;
  genero: string;
  ano: number;
  midia: number;
  estado: number;
  emprestado: boolean;
  nomePessoaEmprestimo?: string;
  consoleId: number;
  console?: Console;  // → adicionar esta linha
}
