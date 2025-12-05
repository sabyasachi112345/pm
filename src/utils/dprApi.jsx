import axios from "axios";
const API_URL = "http://localhost:5000/api/dpr";

export const fetchDPR = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const addDPR = async (dpr) => {
  const res = await axios.post(API_URL, dpr);
  return res.data;
};
