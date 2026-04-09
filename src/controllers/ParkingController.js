const ParkingService = require('../services/ParkingService');
const Vehicle = require('../models/Vehicle');

exports.park = (req, res) => {
    try {
        const { number, type } = req.body;
        const vehicle = new Vehicle(number, type);

        const ticket = ParkingService.parkVehicle(vehicle);
        res.json(ticket);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.exit = (req, res) => {
    try {
        const { ticketId } = req.body;
        const result = ParkingService.exitVehicle(ticketId);

        res.json(result);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};