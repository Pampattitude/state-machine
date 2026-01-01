import { evaluate } from "./state-machine";

const main = async () => {
  const stateMachine = {
    start: { step1: async () => true, step2: async () => true },
    step1: {
      step2: (ctx: { moveToStep2: boolean }) => ctx.moveToStep2 == true,
    },
    step2: { end: async (ctx: { done: boolean }) => ctx.done == true },
    end: {},
  };

  let currentState = "start";
  currentState = await evaluate("start", stateMachine, {});
  console.log(currentState, {});

  currentState = await evaluate(currentState, stateMachine, {
    moveToStep2: true,
  });
  console.log(currentState, { moveToStep2: true });

  currentState = await evaluate(currentState, stateMachine, { done: true });
  console.log(currentState, { done: true });

  return { currentState };
};

main().then(console.log).catch(console.error);
