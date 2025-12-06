export function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function errorDuplicateValue(value) {
  if (value.includes(".")) {
    value = value.split(".")[1];
  }
  value = value.charAt(0).toUpperCase() + value.slice(1);
  if (value.includes("_")) {
    value = value.split("_");
    value = value
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
  }
  return value;
}
