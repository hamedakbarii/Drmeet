const numberCheck = (
  value: string,
  func: (v: string) => void,
  considerDot = false
) => {
  let isNumber = false;

  if (considerDot) isNumber = /^\d*\.?\d*$/.test(value);
  else isNumber = /^\d{0,}$/.test(value);

  if (isNumber) return func(value);
  return null;
};

export { numberCheck };
