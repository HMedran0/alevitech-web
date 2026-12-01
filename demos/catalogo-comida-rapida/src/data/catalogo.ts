export type Categoria = { id: string; nombre: string };
export type Producto = {
  id: string;
  categoria: string;
  nombre: string;
  descripcion: string;
  precio: number;
  /** Nombre del archivo en src/assets/productos (sin extensión). */
  imagen: string;
  etiqueta?: "Más pedido" | "Nuevo" | "Para compartir";
};

export const CATEGORIAS: Categoria[] = [
  { id: "hamburguesas", nombre: "Hamburguesas" },
  { id: "perros", nombre: "Perros" },
  { id: "salchipapas", nombre: "Salchipapas y picadas" },
  { id: "bebidas", nombre: "Bebidas" },
  { id: "adiciones", nombre: "Adiciones" },
];

export const PRODUCTOS: Producto[] = [
  { id: "h-clasica", categoria: "hamburguesas", nombre: "Hamburguesa clásica", descripcion: "Carne de res 150 g, queso, lechuga, tomate y salsas de la casa.", precio: 16000, imagen: "hamburguesa-clasica", etiqueta: "Más pedido" },
  { id: "h-doble", categoria: "hamburguesas", nombre: "Hamburguesa doble carne", descripcion: "Dos carnes de res, doble queso, lechuga y tomate.", precio: 22000, imagen: "hamburguesa-doble" },
  { id: "h-pollo", categoria: "hamburguesas", nombre: "Hamburguesa de pollo crispy", descripcion: "Pechuga apanada crocante, queso, lechuga y salsa de ajo.", precio: 18000, imagen: "hamburguesa-pollo" },
  { id: "h-ranchera", categoria: "hamburguesas", nombre: "Hamburguesa ranchera", descripcion: "Carne de res, tocineta, queso, lechuga, tomate y salsa BBQ.", precio: 21000, imagen: "hamburguesa-ranchera", etiqueta: "Nuevo" },
  { id: "p-sencillo", categoria: "perros", nombre: "Perro sencillo", descripcion: "Salchicha, queso rallado, papa ripio y salsas.", precio: 10000, imagen: "perro-sencillo" },
  { id: "p-especial", categoria: "perros", nombre: "Perro especial", descripcion: "Salchicha, queso fundido, tocineta, papa ripio y salsas.", precio: 14000, imagen: "perro-especial", etiqueta: "Más pedido" },
  { id: "s-personal", categoria: "salchipapas", nombre: "Salchipapa personal", descripcion: "Papa a la francesa, salchicha, queso y salsas.", precio: 12000, imagen: "salchipapa-personal" },
  { id: "s-familiar", categoria: "salchipapas", nombre: "Salchipapa familiar", descripcion: "Porción grande para 3 o 4 personas, con queso y salsas.", precio: 28000, imagen: "salchipapa-familiar", etiqueta: "Para compartir" },
  { id: "s-picada", categoria: "salchipapas", nombre: "Picada para dos", descripcion: "Carne, chorizo, salchicha, maduro, papa y arepitas.", precio: 35000, imagen: "picada-para-dos", etiqueta: "Para compartir" },
  { id: "b-gaseosa", categoria: "bebidas", nombre: "Gaseosa 400 ml", descripcion: "Sabores disponibles según inventario del día.", precio: 4000, imagen: "gaseosa" },
  { id: "b-limonada", categoria: "bebidas", nombre: "Limonada natural", descripcion: "Preparada al momento, 12 oz.", precio: 6000, imagen: "limonada-natural" },
  { id: "b-mora", categoria: "bebidas", nombre: "Jugo de mora en agua", descripcion: "Fruta natural, 12 oz.", precio: 6000, imagen: "jugo-de-mora" },
  { id: "a-papas", categoria: "adiciones", nombre: "Papas a la francesa", descripcion: "Porción mediana.", precio: 6000, imagen: "papas-francesa" },
  { id: "a-queso", categoria: "adiciones", nombre: "Queso extra", descripcion: "Para cualquier producto.", precio: 2500, imagen: "queso-extra" },
  { id: "a-tocineta", categoria: "adiciones", nombre: "Tocineta extra", descripcion: "Para cualquier producto.", precio: 3000, imagen: "tocineta-extra" },
];
