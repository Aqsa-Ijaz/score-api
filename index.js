function calculateScore(passed, total) {
  if (!Number.isInteger(total) || total <= 0) {
    throw new RangeError('Total must be a positive whole number.');
  }

  if (!Number.isInteger(passed) || passed < 0 || passed > total) {
    throw new RangeError('Passed must be a whole number between 0 and total.');
  }

  return (passed / total) * 100;
}

module.exports = calculateScore;