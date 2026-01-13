import axiosClient from "./axiosClient";

export const getTeachers = (params) =>
  axiosClient.get("/teachers", { params });

export const createTeacher = (data) =>
  axiosClient.post("/teachers", data);
