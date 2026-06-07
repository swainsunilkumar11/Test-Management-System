import api from "../../../api/axios";
import type { CreateTestPayload, TestResponse } from "../types/test.types";


export const getAllTests =
  async (): Promise<TestResponse> => {
    const response = await api.get("/tests");
    return response.data;
  };

export const deleteTest = async (
  id: string
) => {
  const response = await api.delete(
    `/tests/${id}`
  );

  return response.data;
};

export const getTestById = async (
  id: string
) => {
  const response = await api.get(
    `/tests/${id}`
  );

  return response.data;
};

export const updateTest = async (
  id: string,
  payload: any
) => {
  const response =
    await api.put(
      `/tests/${id}`,
      payload
    );

  return response.data;
};

export const createTest = async (
  payload: CreateTestPayload
) => {
  const response = await api.post(
    "/tests",
    payload
  );

  return response.data;
};