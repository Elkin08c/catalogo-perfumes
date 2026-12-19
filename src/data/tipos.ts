export type Genero = "mujer" | "hombre" | "unisex";
export type Momento = "dia" | "noche" | "ambos";

export interface Familia {
  nombre: string;
  luz: string;
  tinta: string;
  particula?: string;
  frase: string;
}

export interface Perfume {
  id: string;
  nombre: string;
  marca: string;
  genero: Genero;
  familia: string;
  presentacion?: string;
  precio?: number | string | null;
  imagen?: string;
  descripcion?: string;
  etiqueta?: string;
  notas?: { salida?: string[]; corazon?: string[]; fondo?: string[] };
  intensidad?: number;
  duracion?: number;
  estela?: number;
  momento?: Momento;
  demo?: boolean;
}

export interface Tienda {
  nombre: string;
  whatsapp: string;
  moneda: string;
  eslogan: string;
  ayuda?: [string, string][];
  destacados?: string[];
  puertas?: Partial<Record<Genero, string[]>>;
  /** Selecciones para regalar: cada perfume va con la ocasión en que mejor queda */
  selecciones?: Seleccion[];
}

export interface Seleccion {
  id: string;
  nombre: string;
  frase: string;
  perfumes: [id: string, ocasion: string][];
}
