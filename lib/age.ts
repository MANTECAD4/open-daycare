function parseIsoDate(value: string): [number, number, number] {
  const [year, month, day] = value.split("-").map(Number);
  return [year, month, day];
}

export function getAgeYears(birthDate: string, referenceDate: string): number {
  const [birthYear, birthMonth, birthDay] = parseIsoDate(birthDate);
  const [refYear, refMonth, refDay] = parseIsoDate(referenceDate);

  const years = refYear - birthYear;
  const birthdayPassed =
    Date.UTC(refYear, refMonth - 1, refDay) >=
    Date.UTC(refYear, birthMonth - 1, birthDay);

  return birthdayPassed ? years : years - 1;
}
