// Example mock API call (replace with your backend URL if you have one)
import axios from "axios";

export const addProject = async (data) => {
  // If you have a real API, replace URL below with it:
  // return axios.post("/api/projects", data);

  // Mock local behavior for now:
  return new Promise((resolve) => {
    console.log("Mock addProject:", data);
    setTimeout(() => resolve({ data: { success: true } }), 500);
  });
};
