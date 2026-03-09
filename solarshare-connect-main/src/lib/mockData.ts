export interface Producer {
  id: string;
  name: string;
  email: string;
  lat: number;
  lng: number;
  capacity: number;
  available: number;
  role: "producer";
}

export interface Consumer {
  id: string;
  name: string;
  email: string;
  lat: number;
  lng: number;
  role: "consumer";
}

export interface EnergyRequest {
  id: string;
  consumerId: string;
  consumerName: string;
  producerId: string;
  producerName: string;
  amount: number;
  status: "pending" | "accepted" | "rejected";
  date: string;
}

export const mockProducers: Producer[] = [
  { id: "p1", name: "Rahul Sharma", email: "rahul@email.com", lat: 28.6139, lng: 77.2090, capacity: 10, available: 6.5, role: "producer" },
  { id: "p2", name: "Priya Patel", email: "priya@email.com", lat: 28.6200, lng: 77.2150, capacity: 8, available: 4.2, role: "producer" },
  { id: "p3", name: "Amit Kumar", email: "amit@email.com", lat: 28.6080, lng: 77.2000, capacity: 15, available: 9.8, role: "producer" },
  { id: "p4", name: "Sunita Devi", email: "sunita@email.com", lat: 28.6250, lng: 77.1950, capacity: 12, available: 7.1, role: "producer" },
  { id: "p5", name: "Vikram Singh", email: "vikram@email.com", lat: 28.6050, lng: 77.2200, capacity: 20, available: 13.5, role: "producer" },
  { id: "p6", name: "Meera Joshi", email: "meera@email.com", lat: 28.6300, lng: 77.2100, capacity: 6, available: 3.0, role: "producer" },
];

export const mockConsumers: Consumer[] = [
  { id: "c1", name: "Arjun Reddy", email: "arjun@email.com", lat: 28.6170, lng: 77.2120, role: "consumer" },
  { id: "c2", name: "Neha Gupta", email: "neha@email.com", lat: 28.6100, lng: 77.2050, role: "consumer" },
  { id: "c3", name: "Rohan Das", email: "rohan@email.com", lat: 28.6220, lng: 77.2180, role: "consumer" },
];

export const mockRequests: EnergyRequest[] = [
  { id: "r1", consumerId: "c1", consumerName: "Arjun Reddy", producerId: "p1", producerName: "Rahul Sharma", amount: 2.5, status: "pending", date: "2026-03-08" },
  { id: "r2", consumerId: "c2", consumerName: "Neha Gupta", producerId: "p3", producerName: "Amit Kumar", amount: 3.0, status: "accepted", date: "2026-03-07" },
  { id: "r3", consumerId: "c3", consumerName: "Rohan Das", producerId: "p5", producerName: "Vikram Singh", amount: 5.0, status: "rejected", date: "2026-03-06" },
  { id: "r4", consumerId: "c1", consumerName: "Arjun Reddy", producerId: "p2", producerName: "Priya Patel", amount: 1.5, status: "accepted", date: "2026-03-05" },
];

export function getDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
