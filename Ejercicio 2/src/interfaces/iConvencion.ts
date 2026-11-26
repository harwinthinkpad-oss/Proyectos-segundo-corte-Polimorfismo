export type RegistroAsistente = {
  nombre: string;
  cedula: number;
  tipo: "Visitante" | "Cosplayer";
  monto: number;
  tickets: number;
};

export interface iConvencion {
  onNuevoAsistente(callback: () => void): void;
  reportar({
    asistente,
    totalRecaudado,
    promedioCosplayers,
    totalTickets,
  }: {
    asistente: RegistroAsistente | null;
    totalRecaudado: number;
    promedioCosplayers: number;
    totalTickets: number;
  }): void;
}