import { formatDate } from '@angular/common';
import { Injectable } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/compat/database';
import { firstValueFrom } from 'rxjs';
import vehicleData from 'src/assets/data/data.json'; // Adjust the path to your file
import { N_VehicleTable, VehicleModel } from '../db-models/Vehicle-model';

@Injectable({
    providedIn: 'root',
})
export class DatabaseMigrationService {
    private vehicleTablePath = N_VehicleTable; // Update with your Firebase table path

    constructor(private db: AngularFireDatabase) { }

    async addSearchIndexToExistingRecords(): Promise<void> {
        try {
            // Fetch all vehicles from the database
            const vehiclesSnapshot = await firstValueFrom(
                this.db.list<VehicleModel>(this.vehicleTablePath).snapshotChanges()
            );

            // Iterate through each vehicle and add the searchIndex
            for (const vehicleSnap of vehiclesSnapshot) {
                const vehicleKey = vehicleSnap.key; // Get the Firebase key
                const vehicleData = vehicleSnap.payload.val() as VehicleModel;

                if (vehicleKey && vehicleData) {
                    // Generate the searchIndex from all relevant fields
                    const SearchIndex = this.generateSearchIndex(vehicleData);

                    // Update the record in Firebase with the new searchIndex field
                    await this.db
                        .object(`${this.vehicleTablePath}/${vehicleKey}`)
                        .update({ SearchIndex: SearchIndex });
                }
            }

            console.log('Migration completed: searchIndex added to all records.');
        } catch (error) {
            console.error('Error during migration:', error);
        }
    }

    async removeOldSearchIndex(): Promise<void> {
        try {
            // Fetch all vehicle records from the database
            const vehiclesSnapshot = await firstValueFrom(
                this.db.list<VehicleModel>(this.vehicleTablePath).snapshotChanges()
            );

            const totalVehicles = vehiclesSnapshot.length; // Total number of records
            console.log(`Found ${totalVehicles} vehicles to process.`);

            // Counter to track progress
            let processedCount = 0;

            // Iterate through each vehicle snapshot
            for (const vehicleSnap of vehiclesSnapshot) {
                const vehicleKey = vehicleSnap.key; // Get the Firebase key

                if (vehicleKey) {
                    // Remove the `searchIndex` field
                    await this.db
                        .object(`${this.vehicleTablePath}/${vehicleKey}/searchIndex`)
                        .remove();

                    // Increment the processed count
                    processedCount++;

                    // Calculate and log the progress percentage
                    const progress = ((processedCount / totalVehicles) * 100).toFixed(2);
                    console.log(
                        `Processed ${processedCount}/${totalVehicles} vehicles (${progress}%). Removed searchIndex for key: ${vehicleKey}`
                    );
                }
            }

            console.log('Migration completed: searchIndex removed from all records.');
        } catch (error) {
            console.error('Error during searchIndex removal:', error);
        }
    }


    private generateSearchIndex(vehicle: VehicleModel): string {
        const fieldsToInclude = {
            StockNo: vehicle.StockNo,
            //   Status: vehicle.Status,
            Brand: vehicle.Brand,
            Model: vehicle.Model,
            Trim: vehicle.Trim,
            Style: vehicle.Style,
            Engine: vehicle.Engine,
            Transmission: vehicle.Transmission,
            //   ExteriorColor: vehicle.ExteriorColor,
            Year: vehicle.Year,
            //   Mileage: vehicle.Mileage,
            //   Doors: vehicle.Doors,
            Drivetrain: vehicle.Drivetrain,
            VIN: vehicle.VIN,
            City: vehicle.City,
            State: vehicle.State,
            //   Dealer: vehicle.Dealer,
            //   Price: vehicle.Price,
            //   SafetyTest: vehicle.SafetyTest,
        };

        // Concatenate all relevant fields into a single searchable string
        return Object.values(fieldsToInclude)
            .filter((value) => !!value) // Remove null or undefined values
            .map((value) => value
                .toString()
                .toLowerCase()
                .trim()
                .replace(/[|,.$%#@!^&*()_+={}[\]:;"'<>\?/\\~`-]/g, '')
            )
            .join(' '); // Join all fields with a space
    }


    getdataFromDisktoFirebase() {
        vehicleData.Vehicles.forEach(x => {
            let tempVehicle: VehicleModel = {
                StockNo: x.StockNumber,
                Status: "AVAILABLE",
                Brand: x.Make,
                Model: x.Model,
                Trim: x.Trim,
                Style: x.BodyType,
                Engine: x.Engine.replace("LITER", "L"),
                Transmission: x.Transmission,
                ExteriorColor: x.ExteriorColor ?? "",
                Year: x.Year.toString(),
                Mileage: x.Odometer.toString(),
                Doors: x.Doors,
                Drivetrain: x.Drivetrain,
                VIN: x.Vin,
                City: "NEWORK",
                State: "NJ",
                Dealer: "PYRAMIDS AUTO OUTLET",
                Price: x.VehiclePrice.toString(),
                ExteriorImages: [],
                InteriorImages: [],
                OfficialTrailer: "",
                SafetyRate: "",
                SafetyTestVideo: "",
                SearchIndex: "",
                // timeStamp: formatDate(Date(), 'dd-MMM-yyyy hh:mm a', 'en-US'),
                timeStamp: formatDate(Date(), 'yyyyMMddHHmm', 'en-US'),
            }
            tempVehicle = { ...tempVehicle, SearchIndex: this.generateSearchIndex(tempVehicle) }
            console.log(tempVehicle)
            this.db.list<VehicleModel>(this.vehicleTablePath).set(tempVehicle.StockNo, { ...tempVehicle });
        })
    }
}
