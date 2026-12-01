import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { normalizeQuantity } from "@/lib/quantity";

export function QuantityInput({ value, stock, onChange, label = "Quantidade" }: {
  value: number; stock: number; onChange: (value: number) => void; label?: string;
}) {
  const [draft, setDraft] = useState(String(value));
  useEffect(() => { setDraft(String(value)); }, [value]);
  const commit = (next: number) => {
    const quantity = normalizeQuantity(next, stock);
    setDraft(String(quantity));
    onChange(quantity);
  };
  return <div className="flex shrink-0 items-center rounded-md border border-input">
    <Button type="button" variant="ghost" size="icon" disabled={stock <= 0 || value <= 1} onClick={() => commit(value - 1)} aria-label={`Menos — ${label}`}><Minus /></Button>
    <Input type="number" inputMode="numeric" min={1} max={Math.max(1, Math.floor(stock))} step={1}
      aria-label={label} value={draft} disabled={stock <= 0}
      className="w-14 rounded-none border-0 px-1 text-center font-bold shadow-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      onChange={(event) => {
        const next = event.target.value;
        setDraft(next);
        if (next !== "") commit(Number(next));
      }}
      onBlur={() => commit(Number(draft))}
      onKeyDown={(event) => {
        if (event.key === "Enter") { event.preventDefault(); event.currentTarget.blur(); }
      }} />
    <Button type="button" variant="ghost" size="icon" disabled={stock <= 0 || value >= Math.floor(stock)} onClick={() => commit(value + 1)} aria-label={`Mais — ${label}`}><Plus /></Button>
  </div>;
}