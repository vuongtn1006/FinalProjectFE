import axiosClient from "./axiosClient";

export const getPositions = () =>
  axiosClient.get("/teacher-positions");

export const createPosition = (data) =>
  axiosClient.post("/teacher-positions", data);
