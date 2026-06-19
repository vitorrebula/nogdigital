import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/* Helper padrão shadcn: junta classes condicionais e resolve conflitos
   de Tailwind (a última classe vence). Usado por componentes em components/ui. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
