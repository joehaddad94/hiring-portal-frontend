export const arraySubset = <T>(arr: T[], target: T[]): boolean => {
  const filtered: T[] = [];
  arr.forEach((e) => {
    if (target.includes(e)) {
      filtered.push(e);
    }
  });
  return filtered.length > 0;
};
