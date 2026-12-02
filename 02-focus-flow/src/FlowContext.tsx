import { createContext, useContext, useState, type ReactNode } from "react";

import { type Item, type ItemWithoutID } from "./utils.ts";

type FlowContextType = {
  items: Item[];
  handleAddItem: (item: ItemWithoutID) => void;
  handleDeleteItem: (id: string) => void;
};

const FlowContext = createContext<FlowContextType | undefined>(undefined);

export const FlowContextProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<Item[]>([]);

  const handleAddItem = (item: ItemWithoutID) => {
    setItems((prev) => [...prev, { ...item, id: Date.now().toString() }]);
  };

  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <FlowContext.Provider value={{ items, handleAddItem, handleDeleteItem }}>
      {children}
    </FlowContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useFlowContext = () => {
  const context = useContext(FlowContext);
  if (context === undefined) {
    throw new Error("useFlowContext must be used within a FlowContextProvider");
  }

  return context;
};
