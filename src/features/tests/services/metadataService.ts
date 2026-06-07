import api from "../../../api/axios";

export interface Subject {
  id: string;
  name: string;
}

export interface Topic {
  id: string;
  name: string;
  subject_id?: string;
}

export interface SubTopic {
  id: string;
  name: string;
  topic_id?: string;
}

export const getSubjects = async () => {
  const res = await api.get("/subjects");
  return res.data;
};

export const getTopicsBySubject = async (
  subjectId: string
) => {
  const res = await api.get(
    `/topics/subject/${subjectId}`
  );

  return res.data;
};

export const getSubTopics = async (
  topicIds: string[]
) => {
  const res = await api.post(
    "/sub-topics/multi-topics",
    {
      topicIds,
    }
  );

  return res.data;
};