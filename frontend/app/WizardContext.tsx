import { useState } from "react";
import { createContext } from "react-router";

const WizardContext = createContext(null);

function WizardProvider({ children }) {
  const [answers, setAnswers] = useState({});

  return (
    <WizardContext.Provider value={{ answers, setAnswers }}>
      {children}
    </WizardContext.Provider>
  );
}