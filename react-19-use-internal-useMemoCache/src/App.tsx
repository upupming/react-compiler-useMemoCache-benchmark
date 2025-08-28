import { useEffect, useRef, useState } from 'react';
import logo from './logo.svg';
import './App.css';

function Expensive() {
  // console.log('Expensive rendered');
  return <span>Rendered: {new Date().toLocaleTimeString()}</span>;
}

function App() {
  const [count, setCount] = useState(0);
  let intervalRef = useRef<number[]>([]);
  
  // count > 100 时，清除定时器
  useEffect(() => {
    // console.log('count', count, intervalRef.current);
    if (count > 10) {
      intervalRef.current.forEach(interval => clearInterval(interval));
      console.timeEnd('benchmark');
    }
  }, [count])
  
  useEffect(() => {
    console.time('benchmark');
    intervalRef.current.push(setInterval(() => {
      setCount(count => count + 1);
    }, 1000));
  }, [])
  
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
    }}>
      <div style={{ width: 200, height: 200, border: '1px solid #000' }}>
        <span style={{ display: 'block', textAlign: 'center' }}>Count: {count}</span>
        <button style={{ display: 'block', margin: '10px auto', backgroundColor: 'red', color: 'white', padding: '10px 20px', borderRadius: '5px', border: 'none', cursor: 'pointer' }} onClick={() => setCount(count + 1)}>Increase</button>
      </div>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
        height: '30%',
        overflow: 'auto',
      }}>
        {Array(10000).fill(0).map((_, index) => <Expensive count={count} key={index} />)}
      </div>
    </div>
  );
}

export default App;
