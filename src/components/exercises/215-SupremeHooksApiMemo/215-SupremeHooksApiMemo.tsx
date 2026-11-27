import { memo, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';

interface CounterProps {
  onClick: Dispatch<SetStateAction<number>>;
  value: number;
}

const Increment = memo((props: CounterProps) => {
  console.log('Increment rendered');
  return (
    <p>
      <button onClick={() => props.onClick((prev) => prev + 1)}>
        Increment value: {props.value}
      </button>
    </p>
  );
});

const Decrement = memo((props: CounterProps) => {
  console.log('Decrement rendered');
  return (
    <p>
      <button onClick={() => props.onClick((prev) => prev - 1)}>
        Decrement value: {props.value}
      </button>
    </p>
  );
});

function SupremeHooksApiMemo() {
  const [first, setFirst] = useState(0);
  const [second, setSecond] = useState(0);

  return (
    <div>
      <Increment onClick={setFirst} value={first} />
      <Decrement onClick={setSecond} value={second} />
    </div>
  );
}
export default SupremeHooksApiMemo;
