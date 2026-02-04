const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface TruckWithDriver {
  truckId: string;
  licensePlate: string;
  truckType: string;
  zoneName: string;
  driverName: string | null;
  driverLastName: string | null;
  status: string;
  lastUpdate: string;
}

export const trucksService = {
  async getTrucksWithDrivers(): Promise<TruckWithDriver[]> {
    const response = await fetch(`${API_URL}/trucks/with-drivers`);
    if (!response.ok) throw new Error('Error al obtener camiones');
    return response.json();
  }
};