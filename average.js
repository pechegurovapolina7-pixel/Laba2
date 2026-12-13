function calculateAverage(data) {
    if (!data.length) return 0;
    const sum = data.reduce((acc, student) => acc + student.score, 0);
    return Number((sum / data.length).toFixed(2));
}

module.exports = { calculateAverage };