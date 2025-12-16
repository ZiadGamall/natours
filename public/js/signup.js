import axios from "axios";
import { showAlert } from "./alerts";

export const signup = async (data) => {
  try {
    const res = await axios({
      method: "POST",
      url: "/api/v1/users/signup",
      data,
    });

    if (res.data.status === "success") {
      showAlert("success", "Account created successfully!");
      window.setTimeout(() => {
        location.assign("/");
      }, 1500);
    } else {
      console.log("Something went wrong, please try again later!");
    }
  } catch (err) {
    console.log("AXIOS ERROR:", err);
    showAlert("error", err.response.data.message);
  }
};
