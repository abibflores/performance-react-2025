// Mock API para simular llamadas
export function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { name: "Item 1" },
        { name: "Item 2" },
        { name: "Item 3" },
        { name: "Item 4" },
        { name: "Item 5" },
      ]);
    }, 1000);
  });
}
