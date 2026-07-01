const axios = require("axios");
const { solveKnapsack } = require("./knapsackService");

const api = axios.create({
    baseURL: process.env.BASE_URL,
    headers: {
        Authorization: `Bearer ${process.env.ACCESS_TOKEN}`
    }
});

function extractArray(response) {
    if (Array.isArray(response.data)) return response.data;

    if (response.data && Array.isArray(response.data.data))
        return response.data.data;

    if (response.data && Array.isArray(response.data.vehicles))
        return response.data.vehicles;

    if (response.data && Array.isArray(response.data.depots))
        return response.data.depots;

    throw new Error("Unexpected API response format");
}

async function getDepots() {
    const response = await api.get("/evaluation-service/depots");
    return extractArray(response);
}

async function getVehicles() {
    const response = await api.get("/evaluation-service/vehicles");
    return extractArray(response);
}

async function generateSchedule() {
    const depots = await getDepots();
    const vehicles = await getVehicles();

    const result = [];

    for (const depot of depots) {
        const capacity = depot.MechanicHours;

        const selectedTasks = solveKnapsack(vehicles, capacity);

        const totalDuration = selectedTasks.reduce(
            (sum, item) => sum + item.Duration,
            0
        );

        const totalImpact = selectedTasks.reduce(
            (sum, item) => sum + item.Impact,
            0
        );

        result.push({
            depotId: depot.DepotID,
            mechanicHours: capacity,
            totalDuration,
            totalImpact,
            tasks: selectedTasks
        });
    }

    return result;
}

module.exports = {
    generateSchedule
};