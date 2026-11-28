export type Category = "Todos" | "E-books" | "Agentes de IA" | "Digitais" | "Físicos";

export type Product = {
  id: number;
  name: string;
  description: string;
  category: Exclude<Category, "Todos">;
  price: string;
  oldPrice?: string;
  badge?: string;
  icon: "book" | "bot" | "sheet" | "box";
  art: string;
  featured?: boolean;
  checkoutUrl?: string;
};
