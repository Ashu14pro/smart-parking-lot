class ParkingSpot {
    constructor(id, type) {
        this.id = id;
        this.type = type;
        this.isOccupied = false;
        this.vehicle = null;
    }
}

module.exports = ParkingSpot;