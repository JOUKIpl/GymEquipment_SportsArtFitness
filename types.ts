export interface Machine {
  code: string;
  name: string;
  series: string;
  muscles: string[];
  link?: string;
  imageUrl?: string;
}

// FIX: Add MachineWithCategory interface to resolve import error.
export interface MachineWithCategory extends Machine {
  category: string;
}
