class FeeService {
    static calculate(entryTime, exitTime, type) {
        const hours = Math.ceil((exitTime - entryTime) / (1000 * 60 * 60));

        const rates = {
            BIKE: 10,
            CAR: 20,
            TRUCK: 30
        };

        return hours * rates[type];
    }
}

module.exports = FeeService;