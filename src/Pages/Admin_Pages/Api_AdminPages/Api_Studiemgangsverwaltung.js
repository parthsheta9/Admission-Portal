import { v4 as uuidv4 } from "uuid";

// Fetch all courses
export const fetchCourses = async () => {
  const response = await fetch("/api/courses");
  if (!response.ok) throw new Error("Error fetching courses");
  return response.json();
};

// Create a new course
export const createCourse = async (newCourse) => {
  const response = await fetch("/api/courses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...newCourse, courseId: uuidv4() }),
  });
  if (!response.ok) throw new Error("Error creating course");
  return response.json();
};

// Delete a course
export const deleteCourse = async (courseId) => {
  const response = await fetch(`/api/courses/${courseId}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Error deleting course");
};

// Update a course
export const updateCourse = async (updatedCourse) => {
  const response = await fetch(`/api/courses/${updatedCourse.courseId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedCourse),
  });
  if (!response.ok) throw new Error("Error updating course");
  return response.json();
};

{
  /**{
        name: "FinTaxAcc",
        semester: "WiSe 2023",
        plannedLaunch: "01-10-2024",
        plannedEnd: "20-05-2024",
      },
      {
        name: "MathEcoStat",
        semester: "WiSe 2023",
        plannedLaunch: "15-09-2024",
        plannedEnd: "10-06-2025",
      },
      {
        name: "Course Reg Form",
        semester: "WiSe 2023",
        plannedLaunch: "01-08-2024",
        plannedEnd: "30-04-2025",
      }, */
}
