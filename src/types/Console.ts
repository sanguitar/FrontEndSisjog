export interface Console {
  id: number;
  nome: string;
  marca: string;
  anoLancamento: number;
  estado: string;   // ou você pode usar enum string, conforme backend
}
