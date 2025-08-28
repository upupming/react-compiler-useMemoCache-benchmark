import { useState } from "react"; // @enableChangeDetectionForDebugging

export function Expensive({ count }: { count: number }) {
  console.log('Expensive rendered', count);
  const [countValue, setCountValue] = useState(count);
  return <div>Rendered: {new Date().toLocaleTimeString()}, count: {countValue}</div>;
}
