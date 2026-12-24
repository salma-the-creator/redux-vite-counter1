import { useDispatch, useSelector } from "react-redux";
import { toggleOption } from "../store/optionsSlice";

export function OptionsSysteme() {
  const options = useSelector((state) => state.options.liste);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Options système</h1>
      {options.map((option) => (
        <div key={option.id}>
          {option.nom} :{" "}
          <span style={{ color: option.isOn ? "green" : "red", fontWeight: "bold" }}>
            {option.isOn ? "ON" : "OFF"}
          </span>{" "}
          <button onClick={() => dispatch(toggleOption(option.id))}>Changer</button>
        </div>
      ))}
    </div>
  );
}
