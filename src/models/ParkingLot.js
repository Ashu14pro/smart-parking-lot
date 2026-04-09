const ParkingSpot = require('./ParkingSpot');

class ParkingLot {
    constructor() {
        this.spots = [];

        // Create spots
        for (let i = 1; i <= 5; i++) this.spots.push(new ParkingSpot(i, "BIKE"));
        for (let i = 6; i <= 15; i++) this.spots.push(new ParkingSpot(i, "CAR"));
        for (let i = 16; i <= 20; i++) this.spots.push(new ParkingSpot(i, "TRUCK"));
    }

    findAvailableSpot(type) {
        return this.spots.find(
            (spot) => !spot.isOccupied && spot.type === type
        );
    }
}

module.exports = new ParkingLot();