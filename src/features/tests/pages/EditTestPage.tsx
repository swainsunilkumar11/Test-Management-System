import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { getSubjects, getTopicsBySubject, getSubTopics } from "../services/metadataService";
import { getTestById, updateTest, } from "../services/testService";
import "../../../styles/createtest.css";

interface Subject {
  id: string;
  name: string;
}

interface Topic {
  id: string;
  name: string;
}

interface SubTopic {
  id: string;
  name: string;
}

interface TestFormData {
  name: string;
  subject: string;
  topic: string;
  sub_topic: string;
  type: string;
  difficulty: string;
  total_time: number;
  correct_marks: number;
  wrong_marks: number;
  unattempt_marks: number;
  total_questions: number;
  total_marks: number;
}

const EditTestPage = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<TestFormData>();

  const [subjects, setSubjects] =
    useState<Subject[]>([]);

  const [topics, setTopics] =
    useState<Topic[]>([]);

  const [subTopics, setSubTopics] =
    useState<SubTopic[]>([]);

  const [loading, setLoading] =
    useState(false);

  const subjectId =
    watch("subject");

  const topicId =
    watch("topic");

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects =
    async () => {
      try {
        const res = await getSubjects();
        setSubjects(res.data || []);
      } catch (error) {
        console.log(error);
      }
    };

  useEffect(() => {
    if (!id) return;

    loadTestDetails();
  }, [id]);

  const loadTestDetails =
    async () => {
      try {
        const res = await getTestById(id!);
        const test = res.data;

        reset({
          name: test.name,
          subject: test.subject,
          topic: test.topics?.[0] || "",
          sub_topic: test.sub_topics?.[0] || "",
          type: test.type,
          difficulty: test.difficulty,
          total_time: test.total_time,
          correct_marks: test.correct_marks,
          wrong_marks: test.wrong_marks,
          unattempt_marks: test.unattempt_marks,
          total_questions: test.total_questions,
          total_marks: test.total_marks,
        });

        if (test.subject) {
          loadTopics(test.subject, test.topics?.[0]);
        }

        if (test.topics && test.topics.length) {
          loadSubTopics(test.topics[0], test.sub_topics?.[0]);
        }
      } catch (error) {
        console.log(error);
      }
    };


  useEffect(() => {
    if (!subjectId) return;

    loadTopics(subjectId);
  }, [subjectId]);

  const loadTopics =
    async (subjectId: string, selectedTopic?: string) => {
      try {
        const res =
          await getTopicsBySubject(subjectId);

        setTopics(res.data || []);

        if (selectedTopic) {
          setValue("topic", selectedTopic);
        }
      } catch (error) {
        console.log(error);
      }
    };


  useEffect(() => {
    if (!topicId) return;

    loadSubTopics(topicId);
  }, [topicId]);

  const loadSubTopics =
    async (topicId: string, selectedSubTopic?: string) => {
      try {
        const res =
          await getSubTopics([topicId]);

        setSubTopics(res.data || []);

        if (selectedSubTopic) {
          setValue("sub_topic", selectedSubTopic);
        }
      } catch (error) {
        console.log(error);
      }
    };

  const onSubmit =
    async (data: TestFormData) => {
      try {
        setLoading(true);

        const payload = {
          name: data.name,
          type: data.type,
          subject: data.subject,
          topics: [data.topic],
          sub_topics: [data.sub_topic,],
          difficulty: data.difficulty,
          correct_marks:
            Number(data.correct_marks),
          wrong_marks:
            Number(data.wrong_marks),
          unattempt_marks: Number(data.unattempt_marks),
          total_time: Number(data.total_time),
          total_questions: Number(data.total_questions),
          total_marks: Number(data.total_marks),
        };

        await updateTest(id!, payload);

        alert("Test Updated Successfully");

        navigate("/dashboard");
      } catch (error) {
        console.log(error);
        alert("Failed to update test");
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="create-test-page">
      <div className="breadcrumb">
        Test Creation /
        Edit Test
      </div>

      <div className="test-card">
        <form onSubmit={handleSubmit(onSubmit)} >
          <div className="form-grid">
            {/* Subject */}

            <div>
              <label>
                Subject
              </label>

              <select
                {...register(
                  "subject",
                  {
                    required: "Subject is required",
                  }
                )}
              >
                <option value="">   Select Subject </option>

                {subjects.map(
                  (subject) => (
                    <option key={subject.id}
                      value={
                        subject.id
                      }
                    >
                      {
                        subject.name
                      }
                    </option>
                  )
                )}
              </select>

              <span className="error">
                {
                  errors.subject
                    ?.message
                }
              </span>
            </div>

            {/* Test Name */}

            <div>
              <label>
                Name of Test
              </label>

              <input
                {...register(
                  "name",
                  {
                    required:
                      "Test name is required",
                  }
                )}
              />

              <span className="error">
                {
                  errors.name
                    ?.message
                }
              </span>
            </div>

            {/* Topic */}

            <div>
              <label>
                Topic
              </label>

              <select
                {...register(
                  "topic",
                  {
                    required:
                      "Topic is required",
                  }
                )}
              >
                <option value="">
                  Select Topic
                </option>

                {topics.map(
                  (
                    topic
                  ) => (
                    <option
                      key={
                        topic.id
                      }
                      value={
                        topic.id
                      }
                    >
                      {
                        topic.name
                      }
                    </option>
                  )
                )}
              </select>
            </div>

            {/* Sub Topic */}

            <div>
              <label>
                Sub Topic
              </label>

              <select
                {...register(
                  "sub_topic",
                  {
                    required:  "Sub Topic is required",
                  }
                )}
              >
                <option value="">
                  Select Sub Topic
                </option>

                {subTopics.map(
                  (
                    sub
                  ) => (
                    <option
                      key={
                        sub.id
                      }
                      value={
                        sub.id
                      }
                    >
                      {sub.name}
                    </option>
                  )
                )}
              </select>
            </div>

            {/* Duration */}

            <div>
              <label>
                Duration
                (Minutes)
              </label>

              <input
                type="number"
                {...register(
                  "total_time",
                  {
                    required:
                      "Duration required",
                  }
                )}
              />
            </div>

            {/* Difficulty */}

            <div>
              <label>
                Test Difficulty
              </label>

              <div className="difficulty">
                <label>
                  <input
                    type="radio"
                    value="easy"
                    {...register(
                      "difficulty"
                    )}
                  />
                  Easy
                </label>

                <label>
                  <input
                    type="radio"
                    value="medium"
                    {...register(
                      "difficulty"
                    )}
                  />
                  Medium
                </label>

                <label>
                  <input
                    type="radio"
                    value="hard"
                    {...register(
                      "difficulty"
                    )}
                  />
                  Hard
                </label>
              </div>
            </div>
          </div>

          <h4>
            Marking Scheme
          </h4>

          <div className="marking-grid">
            <div>
              <label>
                Wrong Answer
              </label>

              <input
                type="number"
                {...register(
                  "wrong_marks"
                )}
              />
            </div>

            <div>
              <label>
                Unattempted
              </label>

              <input
                type="number"
                {...register(
                  "unattempt_marks"
                )}
              />
            </div>

            <div>
              <label>
                Correct Answer
              </label>

              <input
                type="number"
                {...register(
                  "correct_marks"
                )}
              />
            </div>

            <div>
              <label>
                No of Questions
              </label>

              <input
                type="number"
                {...register(
                  "total_questions"
                )}
              />
            </div>

            <div>
              <label>
                Total Marks
              </label>

              <input type="number"{...register(  "total_marks" )}/>
            </div>
          </div>

          <div className="actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={() =>
                navigate(
                  "/dashboard"
                )
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="next-btn"
              disabled={
                loading
              }
            >
              {loading
                ? "Updating..."
                : "Update Test"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTestPage;