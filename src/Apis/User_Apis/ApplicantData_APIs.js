import axios from "axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

const applicant_id = "ff02d474-5a02-4197-8cee-be0eadab04b3";

export const getApplicantPersonalData = async (applicant_id) => {
  try {
    console.log(`${BASE_URL}/get_profile/${applicant_id}`, "get personal data");
    const { data } = await axios.get(`${BASE_URL}/get_profile/${applicant_id}`);
    console.log(data);

    return data;
  } catch (error) {
    console.error("Error fetching getApplicantPersonalData data:", error);
    throw error;
  }
};

export const updateApplicantPersonalData = async (payload) => {
  {
    try {
      console.log(payload, "edit profile payload");
      const { data } = await axios.post(`${BASE_URL}/edit_profile`, payload);

      return data;
    } catch (error) {
      console.error("Error fetching updateApplicantPersonalData data:", error);
      throw error;
    }
  }
};
