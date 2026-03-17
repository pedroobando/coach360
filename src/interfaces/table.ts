export interface ITable {
  id: string;
  number: string;
  capacity: number;
  placeId: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITable_Place extends ITable {
  placeName: string;
}
