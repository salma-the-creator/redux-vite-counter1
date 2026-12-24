import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setIncome, addExpense } from "../store/expenseSlice";
import "./ExpenseTracker.css";

export function ExpenseTracker() {
  const income = useSelector((state) => state.expense.income);
  const depenses = useSelector((state) => state.expense.liste);
  const dispatch = useDispatch();

  // état local du formulaire (pas besoin de Redux pour ça)
  const [nom, setNom] = useState("");
  const [montant, setMontant] = useState("");

  // valeurs calculées à partir du store
  const totalExpenses = depenses.reduce((total, d) => total + d.montant, 0);
  const remaining = income - totalExpenses;

  const handleAdd = (e) => {
    e.preventDefault(); // empêche le rechargement de la page
    const valeur = Number(montant);
    if (nom.trim() === "" || !valeur || valeur <= 0) return;
    dispatch(addExpense({ nom: nom.trim(), montant: valeur }));
    setNom("");
    setMontant("");
  };

  return (
    <div className="expense-tracker">
      <header className="et-header">
        <span className="et-logo">Logo</span>
        <label className="et-income">
          Income
          <input
            type="number"
            value={income}
            onChange={(e) => dispatch(setIncome(Number(e.target.value)))}
          />
        </label>
      </header>

      <form className="et-form" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Nom de la dépense"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        <input
          type="number"
          className="et-montant"
          placeholder="0"
          min="1"
          value={montant}
          onChange={(e) => setMontant(e.target.value)}
          required
        />
        <button type="submit">Add</button>
      </form>

      <ul className="et-liste">
        {depenses.map((d) => (
          <li key={d.id}>
            <span>{d.nom}</span>
            <span>{d.montant}</span>
          </li>
        ))}
      </ul>

      <footer className="et-footer">
        <div>
          <span>Total expenses</span>
          <span>{totalExpenses}</span>
        </div>
        <div>
          <span>Remaining money</span>
          <span>{remaining}</span>
        </div>
      </footer>
    </div>
  );
}
