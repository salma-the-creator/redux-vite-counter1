import { createSlice } from "@reduxjs/toolkit";

const optionsSlice = createSlice({
  name: "options",
  initialState: {
    liste: [
      { id: 1, nom: "Wi-Fi", isOn: false },
      { id: 2, nom: "Bluetooth", isOn: false },
      { id: 3, nom: "GPS", isOn: false },
    ],
  },

  reducers: {
    // action.payload = id de l'option à changer
    toggleOption: (state, action) => {
      const option = state.liste.find((o) => o.id === action.payload);
      if (option) {
        option.isOn = !option.isOn;
      }
    },
  },
});

export const { toggleOption } = optionsSlice.actions;
export default optionsSlice.reducer;
