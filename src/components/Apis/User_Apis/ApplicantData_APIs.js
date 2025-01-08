import axios from "axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

const applicant_id = "355da604-8544-47b3-b851-911fab733f03";

export const getApplicantPersonalData = async ({}) => {
  try {
    console.log();
    const { data } = await axios.get(`${BASE_URL}/get_profile/${applicant_id}`);
    return data;
  } catch (error) {
    console.error("Error fetching getApplicantPersonalData data:", error);
    throw error;
  }
};

export const updateApplicantPersonalData = async (payload) => {
  {
    try {
      const { data } = await axios.post(`${BASE_URL}/edit_profile`, payload);
      return data;
    } catch (error) {
      console.error("Error fetching updateApplicantPersonalData data:", error);
      throw error;
    }
  }
};
