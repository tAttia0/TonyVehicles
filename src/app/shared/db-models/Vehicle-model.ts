export const N_VehicleTable = "/Vehicle"

export interface VehicleModel {
    id?: string,
    StockNo: string,
    Status: string,
    Brand: string,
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
    ExteriorImages: string[],
    InteriorImages: string[],
    timeStamp: string
}

export enum E_VEHICLE_FIELDS {
    StockNo = "STOCK NO",
    Status = "STATUS",
    Brand = "BRAND",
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

