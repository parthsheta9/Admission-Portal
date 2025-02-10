import axios from "axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

const applicant_id = "8c6a79a6-4e71-46cb-b5c5-3f9a06165097";
const application_id = "edb8eb80-221e-4242-91d6-58f7333ef1d8";
//const application_id = "e678b920-7275-4fd5-b20f-79e10a48cbf4";
//const applicant_id = "ff02d474-5a02-4197-8cee-be0eadab04b3";
//Course-Selection
export const getPrograms = async () => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_available_application_forms/${applicant_id}`
    );

    console.log(data, "get program");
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
    console.log(data, "edit applcation data");
    console.log(`${BASE_URL}/editApplication`, "edit_application");
    return response.data;
  } catch (error) {
    throw error;
  }
};

//Application Page 1
//Get Skills

export const getModuleRequirements = async ({}) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_skills/${application_id}/true`
    );
    console.log(`${BASE_URL}/get_skills/${application_id}/true`, "App Page 1");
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
    console.log(data, "edit skills data");
    return response.data;
  } catch (error) {
    throw error;
  }
};

//Application Page 2
//Further Information (Double Degree)

export const getfurtherInformationData = async ({}) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_further_information/${application_id}`
    );
    console.log(
      `${BASE_URL}/get_further_information/${application_id}`,
      "App Page 2"
    );
    console.log(data, "further info");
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
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

//Application Page 3
//Get Uplaod Documents

export const getUploadDocsData = async ({}) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_application_documents/${application_id}/true`
    );
    console.log(
      `${BASE_URL}/get_application_documents/${application_id}/true`,
      "get Uplaod Data"
    );
    return data;
  } catch (error) {
    console.error("Error fetching get upload docs data:", error);
    throw error;
  }
};
