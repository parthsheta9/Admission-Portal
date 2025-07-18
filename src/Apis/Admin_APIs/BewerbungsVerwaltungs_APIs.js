import axios from "axios";
import { axiosInstance } from "../../Apis/Login_APIs/config/axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

//Bewerbungsverwaltung get Program and Semester

export const getProgramAndSemester = async () => {
  try {
    const { data } = await axiosInstance.get(
      `/get_programs_and_semesters/wiwi`
    );
    return data;
  } catch (error) {
    console.error("Error fetching Program and Semester data:", error);
    throw error;
  }
};

export const getApplicantPersonalData = async ({ application_id, flag }) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_personal_data/${application_id}/${flag}`
    );

    return data;
  } catch (error) {
    console.error("Error fetching getApplicantPersonalData data:", error);
    throw error;
  }
};

export const updateApplicantPersonalDataAdmin = async (payload) => {
  {
    try {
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

export const getApplications = async () => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_applications/cfc4d1a2-123e-429f-9495-10ebff1e0f1d/fcda1d60-baf1-470d-a9c0-51f5b42c035e`
    );

    console.log(
      `${BASE_URL}/get_applications/cfc4d1a2-123e-429f-9495-10ebff1e0f1d/fcda1d60-baf1-470d-a9c0-51f5b42c035e`
    );
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching getApplicantPersonalData data:", error);
    throw error;
  }
};

export const getCompletedModules = async () => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_completed_modules/24975ed9-ddb1-41bf-a55d-00e1c0eac04e/9d03c1ac-178c-419b-8cb0-d874ccc4ec1d`
    );
    console.log(
      `${BASE_URL}/get_completed_modules/24975ed9-ddb1-41bf-a55d-00e1c0eac04e/9d03c1ac-178c-419b-8cb0-d874ccc4ec1d`
    );

    return data;
  } catch (error) {
    console.error("Error fetching getCompletedModules data:", error);
    throw error;
  }
};

export const getObligations = async () => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_obligations/24975ed9-ddb1-41bf-a55d-00e1c0eac04e/9d03c1ac-178c-419b-8cb0-d874ccc4ec1d`
    );

    return data;
  } catch (error) {
    console.error("Error fetching get_obligations data:", error);
    throw error;
  }
};

//
export const editCompletedModuleAdmin = async (payload) => {
  try {
    const { data } = await axios.post(
      `${BASE_URL}/edit_completed_module`,
      payload
    );
    return data;
  } catch (error) {
    console.error("Error editing completed module:", error);
    throw error;
  }
};

export const editObligationAdmin = async (payload) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/edit_obligation`, payload);
    return data;
  } catch (error) {
    console.error("Error editing obligation:", error);
    throw error;
  }
};

export const getskillsData = async () => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_skills_data/24975ed9-ddb1-41bf-a55d-00e1c0eac04e/true`
    );

    return data;
  } catch (error) {
    console.error("Error fetching Get Skills  data:", error);
    throw error;
  }
};
