const { generateSchedule } = require("../services/apiService");
const { log } = require("../utils/logger");

const getSchedule = async (req, res) => {
    try {
        log("Generating schedule...");

        const result = await generateSchedule();

        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        log("Error", error.message);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getSchedule
};