import { CounterDisplay } from "./components/CounterDisplay";
import { CounterInput } from "./components/CounterInput";
import { Interrupteur } from "./components/Interrupteur";
import { OptionsSysteme } from "./components/OptionsSysteme";
import { ExpenseTracker } from "./components/ExpenseTracker";
import Storage from "./components/Storage";

function App() {
  return (
    <>
      <h1>Compteur avec Redux</h1>
      <CounterDisplay />
      <CounterInput />
      <h1>ON / OFF</h1>
      <Interrupteur />
      <OptionsSysteme />
      <h1>Expense Tracker</h1>
      <ExpenseTracker />
      <h1>Storage</h1>
      <Storage />
    </>
  );
}

export default App;
