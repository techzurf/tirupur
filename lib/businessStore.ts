import { Business } from "@/types/business";

const seed: Business[] = [
  {
    _id: "1",
    name: "Sunrise Cafe",
    category: "Restaurants",
    phone: "+1-555-1200",
    location: "Downtown",
    description: "Cozy neighborhood cafe serving breakfast, coffee, and quick bites.",
  },
  {
    _id: "2",
    name: "FitZone Gym",
    category: "Gyms",
    phone: "+1-555-7733",
    location: "West End",
    description: "Modern gym with trainers, group classes, and flexible memberships.",
  },
];

declare global {
  var businessStore: Business[] | undefined;
}

const store = globalThis.businessStore ?? [...seed];
globalThis.businessStore = store;

export const listBusinesses = (filters?: { search?: string; category?: string; location?: string }) => {
  const search = filters?.search?.toLowerCase() || "";
  const category = filters?.category?.toLowerCase() || "";
  const location = filters?.location?.toLowerCase() || "";
  return store.filter((b) => {
    const matchesSearch = !search || b.name.toLowerCase().includes(search) || b.description.toLowerCase().includes(search);
    const matchesCategory = !category || b.category.toLowerCase().includes(category);
    const matchesLocation = !location || b.location.toLowerCase().includes(location);
    return matchesSearch && matchesCategory && matchesLocation;
  });
};

export const getBusinessById = (id: string) => store.find((b) => b._id === id) || null;

export const createBusiness = (input: Omit<Business, "_id">) => {
  const created = { ...input, _id: crypto.randomUUID() };
  store.unshift(created);
  return created;
};

export const updateBusiness = (id: string, input: Partial<Omit<Business, "_id">>) => {
  const idx = store.findIndex((b) => b._id === id);
  if (idx === -1) return null;
  store[idx] = { ...store[idx], ...input };
  return store[idx];
};

export const deleteBusiness = (id: string) => {
  const idx = store.findIndex((b) => b._id === id);
  if (idx === -1) return false;
  store.splice(idx, 1);
  return true;
};
