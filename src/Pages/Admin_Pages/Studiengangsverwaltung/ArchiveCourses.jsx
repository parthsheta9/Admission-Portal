import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

const ArchiveCourses = ({ courses }) => {
  return (
    <div>
      <h2>Archived Courses</h2>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="archived courses table">
          <TableHead>
            <TableRow>
              <TableCell style={{ fontWeight: "bold", fontSize: "18px" }}>
                Course Name
              </TableCell>
              <TableCell
                align="center"
                style={{ fontWeight: "bold", fontSize: "18px" }}
              >
                Semester
              </TableCell>
              <TableCell
                align="center"
                style={{ fontWeight: "bold", fontSize: "18px" }}
              >
                Planned Launch
              </TableCell>
              <TableCell
                align="center"
                style={{ fontWeight: "bold", fontSize: "18px" }}
              >
                Planned End
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {courses.map((course) => (
              <TableRow key={course.program}>
                <TableCell>{course.program}</TableCell>
                <TableCell align="center">{course.semester}</TableCell>
                <TableCell align="center">{course.form_start}</TableCell>
                <TableCell align="center">{course.form_end}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default ArchiveCourses;
