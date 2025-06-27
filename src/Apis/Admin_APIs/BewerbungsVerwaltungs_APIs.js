import axios from "axios";
import { axiosInstance } from "../../Apis/Login_APIs/config/axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

//Bewerbungsverwaltung get Program and Semester

export const getProgramAndSemester = async () => {
  try {
    const url = `/get_programs_and_semesters/wiwi`;
    console.log("🚀 API URL:", url);
    console.log(
      "🔐 Sending withCredentials:",
      axiosInstance.defaults.withCredentials
    );
    console.log("📦 Axios headers:", axiosInstance.defaults.headers);
    const { data } = await axiosInstance.get(
      `/get_programs_and_semesters/wiwi`
    );
    return data;
  } catch (error) {
    console.error("Error fetching Program and Semester data:", error);
    throw error;
  }
};

export const getApplicantPersonalData = async ({ application_id }) => {
  try {
    console.log(
      `${BASE_URL}/get_personal_data/f89f92ad-981e-48fb-b68d-95e787e223d4/true`,
      "get personal data"
    );

    const { data } = await axios.get(
      `${BASE_URL}/get_personal_data/f89f92ad-981e-48fb-b68d-95e787e223d4/true`
    );

    console.log(data);

    return data;
  } catch (error) {
    console.error("Error fetching getApplicantPersonalData data:", error);
    throw error;
  }
};

export const updateApplicantPersonalDataAdmin = async (payload) => {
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
