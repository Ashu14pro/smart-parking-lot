const { v4: uuidv4 } = require('uuid');
const parkingLot = require('../models/ParkingLot');
const Ticket = require('../models/Ticket');
const FeeService = require('./FeeService');

class ParkingService {
    constructor() {
        this.activeTickets = new Map();
    }

    parkVehicle(vehicle) {
        const spot = parkingLot.findAvailableSpot(vehicle.type);

        if (!spot) throw new Error("No spot available");

        spot.isOccupied = true;
        spot.vehicle = vehicle;

        const ticket = new Ticket(uuidv4(), vehicle, spot, new Date());
        this.activeTickets.set(ticket.id, ticket);

        return ticket;
    }

    exitVehicle(ticketId) {
        const ticket = this.activeTickets.get(ticketId);
        if (!ticket) throw new Error("Invalid ticket");

        ticket.exitTime = new Date();
        ticket.fee = FeeService.calculate(
            ticket.entryTime,
            ticket.exitTime,
            ticket.vehicle.type
        );

        // free spot
        ticket.spot.isOccupied = false;
        ticket.spot.vehicle = null;

        this.activeTickets.delete(ticketId);

        return ticket;
    }
}

module.exports = new ParkingService();