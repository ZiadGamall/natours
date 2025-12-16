import axios from "axios";
import { showAlert } from "./alerts";

export const resetPassword = async (token, password, passwordConfirm) => {
  try {
    const res = await axios({
      method: "PATCH",
      url: `/api/v1/users/resetPassword`,
      data: {
        token,
        password,
        passwordConfirm,
      },
    });

    if (res.data.status === "success") {
      showAlert("success", "Password reset successfully!");
      window.setTimeout(() => {
        location.assign("/");
      }, 1500);
    } else {
      showAlert("error", "An error has occured, please try again later!");
    }
  } catch (err) {
    showAlert("error", err.response.data.message);
  }
};
