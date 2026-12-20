export function unitPriceFormatStr(unitPrice: number, unitsNumber: number) {
  return `${priceFormatStr(unitPrice)} x ${unitsNumber}`;
}

export function priceFormatStr(unitPrice: number | string) {
  return `$${Number(unitPrice).toFixed(2)}`;
}

export function totalPriceFormatStr(...prices: Array<number | string>) {
  const total = prices.reduce<number>((sum, price) => {
    const numericPrice =
      typeof price === 'number' ? price : Number(price.replace(/^\$/, ''));

    return sum + numericPrice;
  }, 0);

  return `Total: ${priceFormatStr(total)}`;
}

