export const PROCESS_CONTENT = {
  eyebrow: "Cómo trabajamos",
  title: "Del diagnóstico",
  highlight: "al despegue.",
} as const;

export interface ProcessStep {
  title: string;
  symbol: string;
  description: string;
  color: string;
}

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    title: "Diagnóstico",
    symbol: "troubleshoot",
    description:
      "Entendemos tus objetivos, arquitectura actual y requerimientos técnicos o creativos.",
    color: "#7cc4e8",
  },
  {
    title: "Propuesta",
    symbol: "architecture",
    description:
      "Definimos el alcance, la arquitectura de solución, el plan de trabajo y los entregables.",
    color: "#7fe0c8",
  },
  {
    title: "Desarrollo con entregas parciales",
    symbol: "deployed_code_update",
    description:
      "Avanzamos en ciclos claros para que valides cada módulo o pieza antes de pasar al siguiente.",
    color: "#bfe0a9",
  },
  {
    title: "Lanzamiento y soporte",
    symbol: "rocket_launch",
    description:
      "Desplegamos en producción, documentamos y acompañamos a tu equipo en la operación continua.",
    color: "#f4d9a0",
  },
];
