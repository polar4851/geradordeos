export {};
declare global {
  interface Window {
    tracoOS: {
      getDataFilePath: () => Promise<string | null>;
      selectDataFile: () => Promise<{ path: string; orders: import('./types').ServiceOrder[] } | null>;
      readDataFile: (path: string) => Promise<import('./types').ServiceOrder[]>;
      writeDataFile: (path: string, payload: { app: string; version: number; updatedAt: string; orders: import('./types').ServiceOrder[] }) => Promise<boolean>;
    };
  }
}
