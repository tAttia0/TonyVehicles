export const N_VehicleTable = "/Vehicle"

export interface VehicleModel {
    StockNo: string,
    Status: string,
    Brand: string,
    Model: string,
    Trim: string,
    Style: string,
    Engine: string,
    Transmission: string,
    ExteriorColor: string,
    Year: string,
    Mileage: string,
    Doors: string,
    Drivetrain: string,
    VIN: string,
    City: string,
    State: string,
    Dealer: string,
    Price: string,
    ExteriorImages: string[],
    InteriorImages: string[],
    OfficialTrailer: string,
    SafetyTest: string,
    timeStamp: string
}

export enum E_VEHICLE_FIELDS {
    StockNo = "STOCK NO",
    Status = "STATUS",
    Brand = "BRAND",
    Model = "MODEL",
    Style = "STYLE",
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
    State = "STATE",
    Dealer = "DEALER",
    Price = "EST. PRICE",
    OfficialTrailer = "OFFICIAL TRAILER",
    SafetyTest = "SAFETY TEST",
    timeStamp = "ADDED"
}

