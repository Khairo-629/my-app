import db from "../db";

export interface User {
  id?: number;
  name: string;
  email: string;
}

export const getAllUsers = (callback: (err: any, results?: User[]) => void) => {
  // ✅ Specify parameter types for TypeScript
  db.query("SELECT * FROM users", (err: any, results: any) => {
    if (err) return callback(err);
    callback(null, results);
  });
};
