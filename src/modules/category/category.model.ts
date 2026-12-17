// Model: what a category looks like, and where the data lives
export type Category = {
  id: number;
  name: string;
  pricePerKg: number;
};

// Sample data until we connect MongoDB
export const categories: Category[] = [
  { id: 1, name: "Plastic", pricePerKg: 20 },
  { id: 2, name: "Paper", pricePerKg: 15 },
];
