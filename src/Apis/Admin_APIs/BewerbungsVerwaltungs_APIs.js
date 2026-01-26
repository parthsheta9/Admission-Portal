import axios from "axios";
import { axiosInstance } from "../../Apis/Login_APIs/config/axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

//Bewerbungsverwaltung get Program and Semester

export const getProgramAndSemester = async () => {
  try {
    const { data } = await axiosInstance.get(
      `/get_programs_and_semesters/wiwi`,
    );

    console.log(data, "getProgramAndSemester");
    return data;
  } catch (error) {
    console.error("Error fetching Program and Semester data:", error);
    throw error;
  }
};

export const getApplicantPersonalData = async ({ application_id, flag }) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_personal_data/${application_id}/${flag}`,
    );
    console.log(`${BASE_URL}/get_personal_data/${application_id}/${flag}`);
    console.log(data, "getApplications");
    return data;
  } catch (error) {
    console.error("Error fetching getApplicantPersonalData data:", error);
    throw error;
  }
};

export const updateApplicantPersonalDataAdmin = async (payload) => {
  {
    try {
      console.log(payload, "payload");
      const { data } = await axios.post(`${BASE_URL}/edit_profile`, payload, {
        //  withCredentials: true,
      });

      return data;
    } catch (error) {
      console.error("Error updating updateApplicantPersonalData data:", error);
      throw error;
    }
  }
};

export const getApplications = async (program_id, semester_id) => {
  try {
    console.log(`${BASE_URL}/get_applications/${program_id}/${semester_id}`);
    const { data } = await axios.get(
      `${BASE_URL}/get_applications/${program_id}/${semester_id}`,
    );

    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching applications data:", error);
    throw error;
  }
};

export const getRanking = async (program_id, semester_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_ranking/${program_id}/${semester_id}`,
    );
    console.log(`${BASE_URL}/get_ranking/${program_id}/${semester_id}`);
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching get ranking data:", error);
    throw error;
  }
};

export const getCompletedModules = async (application_id, requirement_id) => {
  try {
    console.log(
      "get_completed_modules",
      `${BASE_URL}/get_completed_modules/${application_id}/${requirement_id}`,
    );
    const { data } = await axios.get(
      `${BASE_URL}/get_completed_modules/${application_id}/${requirement_id}`,
    );

    console.log("get_completed_modules", data);
    return data;
  } catch (error) {
    console.error("Error fetching getCompletedModules data:", error);
    throw error;
  }
};

export const getObligations = async (application_id, requirement_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_obligations/${application_id}/${requirement_id}`,
    );
    console.log("get_obligations", data);
    return data;
  } catch (error) {
    console.error("Error fetching get_obligations data:", error);
    throw error;
  }
};

export const getObligationsByApplication = async (application_id) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/get_obligations/${application_id}`);
    console.log("get_obligations_by_application", data);
    return data;
  } catch (error) {
    console.error("Error fetching get_obligations_by_application data:", error);
    throw error;
  }
};

//
export const editCompletedModuleAdmin = async (payload) => {
  try {
    const { data } = await axios.post(
      `${BASE_URL}/edit_completed_module`,
      payload,
    );
    console.log(payload, "payload");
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

export const deleteObligation = async (payload) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/delete_obligation`, payload);
    return data;
  } catch (error) {
    console.error("Error deleting obligation:", error);
    throw error;
  }
};

export const deleteCompletedModules = async (payload) => {
  try {
    const { data } = await axios.post(
      `${BASE_URL}/delete_completed_module`,
      payload,
    );
    return data;
  } catch (error) {
    console.error("Error deleting Completed Module:", error);
    throw error;
  }
};

export const getSatisfiedRequirements = async (application_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_satisfied_requirements/${application_id}`,
    );
    return data;
  } catch (error) {
    console.error("Error fetching get_satisfied_requirements data:", error);
    throw error;
  }
};

export const getSatisfiedRequirement = async (
  application_id,
  requirement_id,
) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_satisfied_requirement/${application_id}/${requirement_id}`,
    );

    console.log(
      `${BASE_URL}/get_satisfied_requirement/${application_id}/${requirement_id}`,
    );
    return data;
  } catch (error) {
    console.error("Error fetching single requirement data:", error);
    throw error;
  }
};

export const getUploadedDocuments = async (application_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_uploaded_documents/${application_id}`,
    );
    console.log(`${BASE_URL}/get_uploaded_documents/${application_id}`);
    return data;
  } catch (err) {
    const msg =
      err?.response?.data?.message ||
      err?.message ||
      "Failed to fetch uploaded documents";
    console.error("getUploadedDocuments error:", err);
    throw new Error(msg);
  }
};

export const editUploadedDocument = async (payload) => {
  try {
    const { data } = await axios.post(
      `${BASE_URL}/edit_uploaded_document`,
      payload,
    );
    return data;
  } catch (err) {
    const msg =
      err?.response?.data?.message ||
      err?.message ||
      "Failed to edit uploaded document";
    console.error("editUploadedDocument error:", err);
    throw new Error(msg);
  }
};

export const updateFinalDecision = async (payload) => {
  try {
    const { data } = await axios.post(
      `${BASE_URL}/edit_application_decision`,
      payload,
    );
    return data;
  } catch (error) {
    console.error("Error updating final decision:", error);
    throw error;
  }
};
