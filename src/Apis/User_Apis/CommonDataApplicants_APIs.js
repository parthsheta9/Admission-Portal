import axios from "axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

//University data
export const getUniversityData = async () => {
  try {
    const { data } = await axios.get(`${BASE_URL}/get_universities`);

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

//Industry Data
export const getIngData = async () => {
  try {
    const { data } = await axios.get(`${BASE_URL}/get_industries`);

    return data;
  } catch (error) {
    console.error("Error fetching Ind data:", error);
    throw error; // Rethrow the error so React Query handles it properly
  }
};

//Departments Data
export const getDepData = async () => {
  try {
    const { data } = await axios.get(`${BASE_URL}/get_departments`);

    return data;
  } catch (error) {
    console.error("Error fetching Departmentss data:", error);
    throw error; // Rethrow the error so React Query handles it properly
  }
};

//Training Type Data
export const getTrainingData = async () => {
  try {
    const { data } = await axios.get(`${BASE_URL}/get_training_types`);

    return data;
  } catch (error) {
    console.error("Error fetching Training data:", error);
    throw error; // Rethrow the error so React Query handles it properly
  }
};

//English Proficiency
export const getEnglishProficiency = async () => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_language_proficiencies/english/false`
    );

    return data;
  } catch (error) {
    console.error("Error fetching English Proficiency data:", error);
    throw error; // Rethrow the error so React Query handles it properly
  }
};

//German Proficiency
export const getGermanProficiency = async () => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_language_proficiencies/german/false`
    );

    return data;
  } catch (error) {
    console.error("Error fetching German Proficiency data:", error);
    throw error; // Rethrow the error so React Query handles it properly
  }
};
