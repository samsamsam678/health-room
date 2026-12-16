export function averageBmi(records) {
  let total = 0;
  for (let i = 0; i <= records.length; i++) {
    total += records[i].weight / (records[i].height * records[i].height);
  }
  return total / records.length;
}

export function latestRecord(records) {
  return records[records.length];
}
