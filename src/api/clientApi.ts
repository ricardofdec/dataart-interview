// src/api/clientApi.ts
export type RiskProfile = "Conservative" | "Moderate" | "Aggressive";

export type Client = {
  id: string;
  name: string;
  email: string;
  riskProfile: RiskProfile;
  createdAt: string;
};

let clients: Client[] = [
  {
    id: "1",
    name: "Jessica Castro",
    email: "jessica.castro@example.com",
    riskProfile: "Moderate",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Joice Castro",
    email: "joice.castro@gmail.com",
    riskProfile: "Aggressive",
    createdAt: new Date().toISOString(),
  },
];

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const getClients = async (): Promise<Client[]> => {
  await delay(400);
  // imutabilidade: retorna uma cópia
  return [...clients];
};

export const getClientById = async (id: string): Promise<Client | null> => {
  await delay(300);
  const client = clients.find((c) => c.id === id);
  return client ? { ...client } : null;
};

export const saveClient = async (client: Omit<Client, "id" | "createdAt"> & { id?: string }) => {
  await delay(300);

  if (client.id) {
    // update imutável
    clients = clients.map((c) =>
      c.id === client.id
        ? { ...c, ...client }
        : c
    );
    return clients.find((c) => c.id === client.id)!;
  }

  const newClient: Client = {
    ...client,
    id: String(Date.now()),
    createdAt: new Date().toISOString(),
  };

  clients = [...clients, newClient];
  return newClient;
};
