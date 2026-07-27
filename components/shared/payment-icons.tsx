const methods = ["Visa", "Mastercard", "RuPay", "UPI", "Net Banking", "COD"];

export function PaymentIcons() {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Accepted payment methods">
      {methods.map((method) => (
        <li
          key={method}
          className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white/80"
        >
          {method}
        </li>
      ))}
    </ul>
  );
}
