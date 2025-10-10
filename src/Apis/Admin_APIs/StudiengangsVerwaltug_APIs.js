import axios from "axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

//Studiengangsverwaltung
export const getCourses = async () => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_programs_with_application_forms/wiwi`
    );
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching getCourses data:", error);
    throw error;
  }
};

export const getSemesters = async () => {
  try {
    const { data } = await axios.get(`${BASE_URL}/get_current_semesters`);
    return data;
  } catch (error) {
    console.error("Error fetching current semesters data:", error);
    throw error;
  }
};

export const activateApplicationForm = async (payload) => {
  try {
    const { data } = await axios.post(
      `${BASE_URL}/activate_application_form`,
      payload
    );
    return data;
  } catch (error) {
    console.error("Error activate_application_form data:", error);
    throw error;
  }
};

export const updateCourse = async (updatedCourse) => {
  try {
    const { data } = await axios.post(
      `${BASE_URL}/edit_application_form`,
      updatedCourse
    );
    return data;
  } catch (error) {
    console.error("Error updateCourse data:", error);
    throw error;
  }
};

export const cloneApplicationForm = async (application_form_id) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/copy_application_form`,
      {
        id: application_form_id,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error cloneApplicationForm data:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });
    throw error;
  }
};

//EditCourseForm
export async function getApplicationFormData(application_form_id) {
  try {
    const response = await fetch(
      `${BASE_URL}/get_application_form/${application_form_id}`
    );
    const data = await response.json();
    return data; // Make sure to return the parsed JSON data
  } catch (error) {
    console.error("Error fetching getApplicationFormData data:", error);
    throw error;
  }
}

//Module Requirements
export const getRequirements = async (application_form_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_requirements/${application_form_id}`
    );
    return data;
  } catch (error) {
    console.error("Error fetching getRequirements data:", error);
    throw error;
  }
};

export const getEditPreRequisitesData = async (requirement_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_requirement/${requirement_id}`
    );
    return data;
  } catch (error) {
    console.error("Error fetching getEditPreRequisitesData data:", error);
    throw error;
  }
};

export const editRequirement = async (payload) => {
  try {
    const response = await axios.post(`${BASE_URL}/edit_requirement`, payload);
    return response.data;
  } catch (error) {
    console.error("Error fetching editRequirement data:", error);
    throw error;
  }
};

export const deleteRequirement = async (id) => {
  try {
    const response = await axios.post(`${BASE_URL}/delete_requirement`, { id });
    return response.data;
  } catch (error) {
    console.error("Error in deleteRequirement API call:", error);
    throw error; // Ensure errors propagate to the mutation's onError
  }
};

//DocumentRequirements
export const getDocumentRequirements = async (application_form_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_relevant_documents/${application_form_id}`
    );
    return data;
  } catch (error) {
    console.error("Error fetching getDocumentRequirements data:", error);
    throw error;
  }
};

export const getDocList = async () => {
  try {
    const { data } = await axios.get(`${BASE_URL}/get_documents/false`);
    console.log(`${BASE_URL}/get_documents/false`);
    return data;
  } catch (error) {
    console.error("Error fetching get doc list data:", error);
    throw error;
  }
};

export const deleteDocumentRequirements = async (id) => {
  try {
    console.log(id, "delete Document id");
    const response = await axios.post(`${BASE_URL}/delete_relevant_document`, {
      id,
    });

    return response.data;
  } catch (error) {
    console.error("Error deleteDocumentRequirements data:", error);
    throw error;
  }
};

export const getEditDocRequirementData = async (relevant_document_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_relevant_document/${relevant_document_id}`
    );
    return data;
  } catch (error) {
    console.error("Error fetching getEditDocRequirementData data:", error);
    throw error;
  }
};

export const editDocRequirements = async (payload) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/edit_relevant_document`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error editDocRequirements data:", error);
    throw error;
  }
};

//DoubleDegreeRequirements
export const getDoubleDegreeRequirements = async (application_form_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_double_degrees/${application_form_id}`
    );
    return data;
  } catch (error) {
    console.error("Error fetching getDoubleDegreeRequirements data:", error);
    throw error;
  }
};

export const deleteDoubleDegreeRequirements = async (id) => {
  try {
    const response = await axios.post(`${BASE_URL}/delete_double_degree`, {
      id,
    });

    return response.data;
  } catch (error) {
    console.error("Error deleteDoubleDegreeRequirements data:", error);
    throw error;
  }
};

export const getEditDoubleDegreeReqData = async (double_degree_id) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_double_degree/${double_degree_id}`
    );

    return data;
  } catch (error) {
    console.error("Error fetching getEditDoubleDegreeReqData data:", error);
    throw error;
  }
};

export const editDoubleDegreeRequirements = async (payload) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/edit_double_degree`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error editDoubleDegreeRequirementss data:", error);
    throw error;
  }
};

export const activateDoubleDegree = async (payload) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/activate_double_degree`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error activate_double_degree data:", error);
    throw error;
  }
};
