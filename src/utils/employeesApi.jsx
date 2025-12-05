import axios from "axios";
const API_URL = "http://localhost:5000/api/employees";

export const fetchEmployees = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const addEmployee = async (employee) => {
  const res = await axios.post(API_URL, employee);
  return res.data;
};
