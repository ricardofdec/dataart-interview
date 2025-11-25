export type Portfolio = {
  id: string;
  name: string;
  clientName: string;
  currency: string;
  totalValue: number;
  profitLoss: number;
};

const mockPortfolios: Portfolio[] = [
  {
    id: "1",
    name: "Global Growth Fund",
    clientName: "Jessica Castro",
    currency: "USD",
    totalValue: 250000,
    profitLoss: 12000,
  },
  {
    id: "2",
    name: "Balanced Income",
    clientName: "Joice Castro",
    currency: "USD",
    totalValue: 120000,
    profitLoss: -3000,
  },
];

export const getPortfolios = async (): Promise<Portfolio[]> => {
  await new Promise((r) => setTimeout(r, 500)); // delay
  return mockPortfolios;
};

export const getPortfolioById = async (id: string): Promise<Portfolio | null> => {
  await new Promise((r) => setTimeout(r, 500));
  return mockPortfolios.find((p) => p.id === id) ?? null;
};
