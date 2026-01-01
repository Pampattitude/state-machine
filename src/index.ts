import { evaluate } from "./state-machine";

const main = async () => {
  const context = { moveToStep2: false, done: true };
  const stateMachine = {
    start: { step1: async (_: typeof context) => true, step2: async (_: typeof context) => true },
    step1: { step2: (obj: typeof context) => obj.moveToStep2 == true },
    step2: { end: async (obj: typeof context) => obj.done == true },
    end: {},
  };

  let currentState = "start";
  currentState = await evaluate("start", stateMachine, context);
  console.log(currentState, context);

  context.moveToStep2 = true;
  currentState = await evaluate(currentState, stateMachine, context);
  console.log(currentState, context);

  context.done = true;
  currentState = await evaluate(currentState, stateMachine, context);
  console.log(currentState, context);

  return { currentState, context };
};

main().then(console.log).catch(console.error);
