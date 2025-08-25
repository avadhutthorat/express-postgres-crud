import pool from "../config/db.js";

export const getAllUserService = async () => {
  const result = await pool.query("select * from users");
  return result.rows;
};

export const getUserByIdService = async (id) => {
  const result = await pool.query("select * from users where id=$1", [id]);
  return result.rows[0];    
};

export const createUserService = async (name, email) => {
  const result = await pool.query(
    "insert into users(name, email) values ($1, $2) returning *",
    [name, email]
  );
  return result.rows[0];
};

export const updateUserByIdService = async (id, name, email) => {
  const result = await pool.query(
    "update users set name=$2, email=$3 where id=$1 returning *",
    [id, name, email]
  );
  return result.rows[0];
};

export const deleteUserByIdService = async (id) => {
  const result = await pool.query("delete from users where id=$1 returning *", [
    id,
  ]);
  return result.rows[0];
};
