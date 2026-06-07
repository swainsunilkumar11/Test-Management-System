import api from "../../../api/axios";

export const getTestById = async (
  id: string
) => {
  const response =
    await api.get(`/tests/${id}`);

  return response.data;
};

export const fetchQuestions =
  async (
    questionIds: string[]
  ) => {
    const response =
      await api.post(
        "/questions/fetchBulk",
        {
          question_ids:
            questionIds,
        }
      );

    return response.data;
  };

export const publishTest =
  async (
    testId: string
  ) => {
    const response =
      await api.put(
        `/tests/${testId}`,
        {
          status: "live",
        }
      );

    return response.data;
  };