import { useEffect } from "react";
import "./App.css";
import { useCounterStore } from "./store";

//podemos acessar estados da store fora de componentes dessa maneira
const logCount = () => {
  const count = useCounterStore.getState().count;
  console.log({ count });
};
//tambem podemos alterar estados fora de componentens
const descreaseCount = () => {
  useCounterStore.setState(({ count }) => ({
    count: count - 5,
  }));
};

const OtherComponent = ({ count }: { count: number }) => {
  const { decrement, incrementAsync } = useCounterStore();

  //isso é mais performatico do que desestruturação
  const increment = useCounterStore((state) => state.increment);

  useEffect(() => logCount(), []);

  useEffect(() => {
    if (count > 5) descreaseCount();
  }, [count]);

  return (
    <div>
      <div style={{ fontSize: "24px", marginBottom: 40 }}>{count}</div>
      <div style={{ display: "flex", gap: 40, marginBottom: 20 }}>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
      </div>
      <div style={{ display: "flex", gap: 40 }}>
        <button onClick={incrementAsync}>Increment Async</button>
      </div>
    </div>
  );
};

//com zustand, nao precisa envonver os componentes num wrapper
function App() {
  const { count } = useCounterStore();

  return (
    <>
      <OtherComponent count={count} />
    </>
  );
}

export default App;
