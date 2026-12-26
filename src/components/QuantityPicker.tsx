import { useState } from 'react';

interface Props {
  initial?: number;
  max?: number;
  onChange?: (quantity: number) => void;
}

export function QuantityPicker({ initial = 1, max = 10, onChange }: Props) {
  const [quantity, setQuantity] = useState(initial);

  const change = (next: number) => {
    setQuantity(next);
    onChange?.(next);
  };

  return (
    <div>
      <button aria-label="Less" disabled={quantity === 1} onClick={() => change(quantity - 1)}>
        -
      </button>
      <span data-cy="quantity">{quantity}</span>
      <button aria-label="More" disabled={quantity === max} onClick={() => change(quantity + 1)}>
        +
      </button>
    </div>
  );
}
