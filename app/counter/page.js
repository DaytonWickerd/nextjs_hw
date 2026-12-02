import Counter from '@/components/Counter';

export default function CounterPage() {
  return (
    <>
      <h1>Counter</h1>
      <Counter step={1} color="#2563eb" />
      <Counter step={2} color="#16a34a" />
    </>
  );
}
