import { useMemo, useState, type ChangeEvent } from 'react';

function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

function SupremeHooksUseMemo() {
  const maximum = 40;
  const [num, setNum] = useState(1);
  const [counter, setCounter] = useState(1);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    let value = Number(event.target.value);
    if (value > maximum) {
      value = maximum;
    }
    setNum(value);
  };

  const increment = () => {
    setCounter(counter + 1);
  };

  return (
    <div>
      <input type="number" max={maximum} onChange={handleChange} value={num} />

      <p>{useMemo(() => fibonacci(num), [num])}</p>

      <button onClick={increment}>Counter: {counter}</button>
    </div>
  );
}

export default SupremeHooksUseMemo;
