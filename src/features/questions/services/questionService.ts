import api from "../../../api/axios";

export const bulkCreateQuestions =
  async (
    questions: any[]
  ) => {
    const response =
      await api.post(
        "/questions/bulk",
        {
          questions,
        }
      );

    return response.data;
  };

export const updateTestQuestions =
  async (
    testId: string,
    questionIds: string[]
  ) => {
    const response =
      await api.put(
        `/tests/${testId}`,
        {
          questions:
            questionIds,
          total_questions:
            questionIds.length,
        }
      );

    return response.data;
  };