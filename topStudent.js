function findTopStudent(data) {
    if (!data.length) return null;
    const top = data.reduce((max, student) => (student.score > max.score ? student : max), data[0]);
    return top.name;
}

module.exports = { findTopStudent };