import axios from "axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

const applicant_id = "355da604-8544-47b3-b851-911fab733f03";
const application_id = "b9c847ca-838a-4e3e-affe-f82c2745b25c";
//Course-Selection
export const getPrograms = async ({}) => {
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

//Application Page 1
//Get Skills

export const getModuleRequirements = async ({}) => {
  try {
    console.log(`${BASE_URL}/get_skills/${application_id}/true`);
    const { data } = await axios.get(
      `${BASE_URL}/get_skills/${application_id}/true`
    );
    console.log(`${BASE_URL}/get_skills/${application_id}/true`, "URL");
    return data;
  } catch (error) {
    console.error("Error fetching getModuleRequirements data:", error);
    throw error;
  }
};

//Application Page 2
//Further Information (Double Degree)

export const getfurtherInformationData = async ({}) => {
  try {
    console.log(
      `${BASE_URL}/get_further_information/${application_id}`,
      "double"
    );
    const { data } = await axios.get(
      `${BASE_URL}/get_further_information/${application_id}`
    );
    return data;
  } catch (error) {
    console.error("Error fetching getfurtherInformationData data:", error);
    throw error;
  }
};
