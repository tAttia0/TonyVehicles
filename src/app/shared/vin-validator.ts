export class VinValidator {
    // VIN Weights for checksum calculation
    private static readonly VIN_WEIGHTS = [8, 7, 6, 5, 4, 3, 2, 10, 0, 1, 2, 3, 4, 5, 6, 7, 8];
  
    // Character-to-integer mapping for VIN validation
    private static readonly VIN_CHAR_TO_INT: Record<string, number> = {
      'A': 1, 'B': 2, 'C': 3, 'D': 4, 'E': 5, 'F': 6, 'G': 7, 'H': 8, 'J': 1, 'K': 2, 'L': 3,
      'M': 4, 'N': 5, 'P': 7, 'R': 9, 'S': 2, 'T': 3, 'U': 4, 'V': 5, 'W': 6, 'X': 7, 'Y': 8, 'Z': 9,
      '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '0': 0
    };
  
    // Validate the entire VIN
    static isValid(vin: string): boolean {
      if (!vin) return false;
  
      // Check length
      if (vin.length !== 17) {
        return false;
      }
  
      // Check for invalid characters
      if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(vin)) {
        return false;
      }
  
      return true; // All validations passed
    }

  }
  