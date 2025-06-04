import axios from "axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

//Studiengangsverwaltung
export const getProgramAndSemester = async ({ faculty = "wiwi" }) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/get_programs_and_semesters/${faculty}`
    );
    return data;
  } catch (error) {
    console.error("Error fetching Program and Semester data:", error);
    throw error;
  }
};
