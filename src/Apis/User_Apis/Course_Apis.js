import axios from "axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

//Course-Selection
export const getPrograms = async (applicant_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_available_application_forms/${applicant_id}`
    );

    return data;
  } catch (error) {
    console.error("Error fetching getPrograms data:", error);
    throw error;
  }
};

//Course-Selection
export const editApplication = async (data) => {
  try {
    const response = await axios.post(`${BASE_URL}/edit_application`, data);

    return response.data;
  } catch (error) {
    throw error;
  }
};

//Application Page 1
//Get Skills

export const getModuleRequirements = async (application_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_skills/${application_id}/true`
    );

    return data;
  } catch (error) {
    console.error("Error fetching getModuleRequirements data:", error);
    throw error;
  }
};

//Application Page 1
//Edit Skills

export const editSkillsData = async (data) => {
  try {
    const response = await axios.post(`${BASE_URL}/edit_skills`, data);

    return response.data;
  } catch (error) {
    throw error;
  }
};

//Application Page 2
//Further Information (Double Degree)

export const getfurtherInformationData = async (application_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_further_information/${application_id}`
    );

    console.log(`${BASE_URL}/get_further_information/${application_id}`);

    return data;
  } catch (error) {
    console.error("Error fetching getfurtherInformationData data:", error);
    throw error;
  }
};

//Application Page 2
//Edit Further Information

export const editFurtherInformationData = async (applicationData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/edit_further_information`,
      applicationData
    );
    console.log("Page 2 post call", applicationData);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

//Application Page 3
//Get Uplaod Documents

export const getUploadDocsData = async (application_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_application_documents/${application_id}/true`
    );

    console.log(`${BASE_URL}/get_application_documents/${application_id}/true`);
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching get upload docs data:", error);
    throw error;
  }
};

//Application Page 3
//Uplaod Documents

export const uploadDocuments = async (applicationData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/edit_application_documents`,
      applicationData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export const submitApplication = () => {};
