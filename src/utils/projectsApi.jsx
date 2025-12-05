import axios from "axios";

export const getProjects = async () => {
  const res = await axios.get("http://localhost:5000/api/projects");
  return res.data;
};

export const addProject = async (data) => {
  const res = await axios.post("http://localhost:5000/api/projects", data);
  return res.data;
};

// Optional alias so both names work
export const fetchProjects = getProjects;
