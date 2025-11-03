import { create } from "zustand";

//é uma boa praticar criar uma store pra cada feature
//ex: se tiver autenticação, cria ruma store so pra isso
interface CounterStore {
  count: number;
  increment: () => void;
  decrement: () => void;
  incrementAsync: () => Promise<void>;
}

//o retorno de `create` é um hook que pode ser utilizado
//em componentes. sempre crie stores com `use` no começo
export const useCounterStore = create<CounterStore>((set) => ({
  //initial state
  count: 0,
  increment: () => {
    //a função set funciona como o useState
    //pode receber diretamente o valor novo
    //ou receber uma função callback onde o argumento é o valor atual do estado
    set((states) => ({
      count: states.count + 1,
    }));
  },
  decrement: () => {
    set(({ count }) => ({
      count: count - 1,
    }));
  },
  incrementAsync: async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    set((state) => ({ count: state.count + 1 }));
  },
}));
