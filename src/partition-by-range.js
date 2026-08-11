export function partitionByRange(values, min, max) {
  const partitions = {
    below: [],
    within: [],
    above: [],
  };

  for (const value of values) {
    if (value < min) {
      partitions.below.push(value);
    } else if (value > max) {
      partitions.above.push(value);
    } else {
      partitions.within.push(value);
    }
  }

  return partitions;
}
