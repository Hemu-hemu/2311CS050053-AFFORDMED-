function log(message, data = null) {
    const time = new Date().toISOString();

    console.log(`[${time}] ${message}`);

    if (data) {
        console.log(data);
    }
}

module.exports = {
    log
};