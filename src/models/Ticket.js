class Ticket {
    constructor(id, vehicle, spot, entryTime) {
        this.id = id;
        this.vehicle = vehicle;
        this.spot = spot;
        this.entryTime = entryTime;
        this.exitTime = null;
        this.fee = 0;
    }
}

module.exports = Ticket;