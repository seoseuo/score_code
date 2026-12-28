import { useEffect, useState } from "react";

const STORAGE_KEY = "score-code-bag";

function loadBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function useBag() {
  const [bag, setBag] = useState(loadBag);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      /* Continue in memory if storage is unavailable. */
    }
  }, [bag]);

  const addToBag = (id, color) =>
    setBag((items) => {
      const found = items.find(
        (item) => item.id === id && item.color === color,
      );
      return found
        ? items.map((item) =>
            item === found ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...items, { id, color, quantity: 1 }];
    });

  return { bag, setBag, addToBag };
}
