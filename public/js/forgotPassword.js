import axios from "axios";
import { showAlert } from "./alerts";

export const forgotPassword = async (email) => {
  // console.log(email);
  try {
    const res = await axios({
      method: "POST",
      url: "/api/v1/users/forgotPassword",
      data: { email },
    });

    if (res.data.status === "success") {
      showAlert("success", "Reset email sent!");
    } else {
      showAlert(
        "error",
        "There was an error sending reset email, please try again later!",
      );
    }
  } catch (err) {
    console.log(err);
    showAlert("error", err.response.data.message);
  }
};
