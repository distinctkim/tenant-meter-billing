export const calculateBill = (tenant, rate, tax = 0, fee = 0) => {

  const units =
    tenant.units_consumed ??
    tenant.current_reading - tenant.previous_reading;

  const subtotal = units * rate;
  const taxAmount = subtotal * (tax / 100);
  const total = subtotal + taxAmount + fee;

  return {
    units,
    total
  };
};
