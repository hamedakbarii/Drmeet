const numberCheck = (value: string, func: Function) => {
  const isNumber = /^\d{0,}$/.test(value)

  if (isNumber) return func(value)
  return null
}

export { numberCheck }
