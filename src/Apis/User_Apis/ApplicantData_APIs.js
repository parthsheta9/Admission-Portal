import axios from "axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

export const getApplicantPersonalData = async (applicant_id) => {
  try {
    console.log(`${BASE_URL}/get_profile/${applicant_id}`, "get personal data");

    const { data } = await axios.get(
      `${BASE_URL}/get_profile/${applicant_id}`,
      {
        //   withCredentials: true,
      }
    );

    console.log(data);

    return data;
  } catch (error) {
    console.error("Error fetching getApplicantPersonalData data:", error);
    throw error;
  }
};

// Delete account
export const deleteAccount = async (data) => {
  try {
    const response = await axios.post(`${BASE_URL}/delete_account`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateApplicantPersonalData = async (payload) => {
  {
    try {
      console.log(payload, "edit profile payload");
      const { data } = await axios.post(`${BASE_URL}/edit_profile`, payload, {
        //  withCredentials: true,
      });

      return data;
    } catch (error) {
      console.error("Error fetching updateApplicantPersonalData data:", error);
      throw error;
    }
  }
};
