import axios from "axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

//University data
export const getUniversityData = async () => {
  try {
    const { data } = await axios.get(`${BASE_URL}/get_universities`);
    console.log("Unidata", `${BASE_URL}/get_universities`);
    console.log(data, "Unidata");
    return data;
  } catch (error) {
    console.error("Error fetching university data:", error);
    throw error; // Rethrow the error so React Query handles it properly
  }
};

//Country data
export const getCountryData = async () => {
  try {
    const { data } = await axios.get(`${BASE_URL}/get_countries`);

    return data;
  } catch (error) {
    console.error("Error fetching country data:", error);
    throw error; // Rethrow the error so React Query handles it properly
  }
};

//English Proficiency
export const getEnglishProficiency = async (
  application_form_id,
  double_degree_id,
) => {
  try {
    // If double_degree_id is provided, include it in the URL
    const url = double_degree_id
      ? `${BASE_URL}/get_language_proficiencies/english/${application_form_id}/${double_degree_id}`
      : `${BASE_URL}/get_language_proficiencies/english/${application_form_id}`;

    const { data } = await axios.get(url);
    return data;
  } catch (error) {
    console.error("Error fetching English Proficiency data:", error);
    throw error;
  }
};

//German Proficiency
export const getGermanProficiency = async (application_form_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_language_proficiencies/german/${application_form_id}`,
    );

    return data;
  } catch (error) {
    console.error("Error fetching German Proficiency data:", error);
    throw error; // Rethrow the error so React Query handles it properly
  }
};
