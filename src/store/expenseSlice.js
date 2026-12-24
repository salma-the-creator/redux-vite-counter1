import { createSlice } from "@reduxjs/toolkit";

const expenseSlice = createSlice({
  name: "expense",
  initialState: {
    income: 2000,
    liste: [
      { id: 1, nom: "Ordinateur", montant: 300 },
    ],
  },

  reducers: {
    // action.payload = nouveau revenu (nombre)
    setIncome: (state, action) => {
      state.income = action.payload;
    },

    // action.payload = { nom, montant }
    addExpense: (state, action) => {
      state.liste.push({
        id: Date.now(),
        nom: action.payload.nom,
        montant: action.payload.montant,
      });
    },
  },
});

export const { setIncome, addExpense } = expenseSlice.actions;
export default expenseSlice.reducer;
