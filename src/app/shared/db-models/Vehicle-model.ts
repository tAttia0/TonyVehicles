import { CarStatusModel } from "src/assets/data/car-status"

export const N_VehicleTable = "/Vehicle"

export interface VehicleModel {
    id?: string,
    StockNo: string,
    Status: CarStatusModel,
    Make: string,
    Model: string,
    Trim: string,
    Engine: string,
    Transmission: string,
    ExteriorColor: string,
    Year: number,
    Mileage: number,
    Doors: number,
    Drivetrain: string,
    VIN: string,
    City: string,
    State: string,
    ImageURL: string[]
}

export enum VehicleFields {
    id = "id",
    StockNo = "STOCK NO",
    Status = "STATUS",
    Make = "MAKE",
    Model = "MODEL",
    Trim = "TRIM",
    Engine = "ENGINE",
    Transmission = "TRANSMISSION",
    ExteriorColor = "EXTERIOR COLOR",
    Year = "YEAR",
    Mileage = "MILEAGE",
    Doors = "DOORS",
    Drivetrain = "DRIVETRAIN",
    VIN = "VIN",
    City = "CITY",
    State = "STATE"
}

