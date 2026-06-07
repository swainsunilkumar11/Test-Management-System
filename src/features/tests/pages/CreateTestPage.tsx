import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import {
  getSubjects,
  getTopicsBySubject,
  getSubTopics,
} from "../services/metadataService";

import { createTest } from "../services/testService";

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

const CreateTestPage = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    resetField,
    formState: {
      errors,
      isValid,
    },
  } = useForm<TestFormData>({
    mode: "onChange",
    defaultValues: {
      correct_marks: 5,
      wrong_marks: -1,
      unattempt_marks: 0,
      difficulty: "easy",
      type: "practice",
    },
  });

  const [subjects, setSubjects] =
    useState<Subject[]>([]);

  const [topics, setTopics] =
    useState<Topic[]>([]);

  const [subTopics, setSubTopics] =
    useState<SubTopic[]>([]);

  const [loading, setLoading] =
    useState(false);
  const [testType, setTestType] =
    useState("chapter_wise");

  const subjectId =
    watch("subject");

  const topicId =
    watch("topic");

  // Load Subjects
  useEffect(() => {
    const loadSubjects =
      async () => {
        try {
          const res =
            await getSubjects();

          setSubjects(
            res.data || []
          );
        } catch (error) {
          console.log(error);
        }
      };

    loadSubjects();
  }, []);

  // Load Topics
  useEffect(() => {
    if (!subjectId) return;

    const loadTopics =
      async () => {
        try {
          const res =
            await getTopicsBySubject(
              subjectId
            );

          setTopics(
            res.data || []
          );

          resetField("topic");
          resetField(
            "sub_topic"
          );
        } catch (error) {
          console.log(error);
        }
      };

    loadTopics();
  }, [subjectId, resetField]);

  // Load Sub Topics
  useEffect(() => {
    if (!topicId) return;

    const loadSubTopics =
      async () => {
        try {
          const res =
            await getSubTopics([
              topicId,
            ]);

          setSubTopics(
            res.data || []
          );
        } catch (error) {
          console.log(error);
        }
      };

    loadSubTopics();
  }, [topicId]);

  const onSubmit =
    async (
      data: TestFormData
    ) => {
      try {
        setLoading(true);

        const payload = {
          name: data.name,
          type: testType,
          subject: data.subject,
          topics: [data.topic],
          sub_topics: [
            data.sub_topic,
          ],
          correct_marks:
            Number(
              data.correct_marks
            ),
          wrong_marks:
            Number(
              data.wrong_marks
            ),
          unattempt_marks:
            Number(
              data.unattempt_marks
            ),
          difficulty:
            data.difficulty,
          total_time:
            Number(
              data.total_time
            ),
          total_marks:
            Number(
              data.total_marks
            ),
          total_questions:
            Number(
              data.total_questions
            ),
          status: "DRAFT",
        };

        console.log("Payload:", payload);
        

        const response =
          await createTest(
            payload
          );
        console.log(response + "my respone");


        const testId = response?.data?.id;
        console.log(testId);


        if (!testId) {
          throw new Error(
            "Test ID not found"
          );
        }

        navigate(
          `/tests/${testId}/questions`
        );
      } catch (error) {
        console.log(error);
        alert(
          "Failed to create test"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="create-test-page">
      <div className="breadcrumb">
        Test Creation / Create Test /
        Chapter Wise
      </div>

      <div className="test-tabs">
        <button
          type="button"
          className={
            testType === "CHAPTER_WISE"
              ? "active"
              : ""
          }
          onClick={() =>
            setTestType("CHAPTER_WISE")
          }
        >
          Chapter Wise
        </button>

        <button
          type="button"
          className={
            testType === "pyq"
              ? "active"
              : ""
          }
          onClick={() =>
            setTestType("pyq")
          }
        >
          PYQ
        </button>

        <button
          type="button"
          className={
            testType === "mock_test"
              ? "active"
              : ""
          }
          onClick={() =>
            setTestType("mock_test")
          }
        >
          Mock Test
        </button>
      </div>

      <div className="test-card">
        <form
          onSubmit={handleSubmit(
            onSubmit
          )}
        >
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
                    required:
                      "Subject is required",
                  }
                )}
              >
                <option value="">
                  Select Subject
                </option>

                {subjects.map(
                  (
                    subject
                  ) => (
                    <option
                      key={
                        subject.id
                      }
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

              {errors.subject && (
                <span className="error">
                  {
                    errors
                      .subject
                      .message
                  }
                </span>
              )}
            </div>

            {/* Name */}
            <div>
              <label>
                Name of Test
              </label>

              <input
                placeholder="Enter Test Name"
                {...register(
                  "name",
                  {
                    required:
                      "Test Name is required",
                    minLength:
                    {
                      value: 3,
                      message:
                        "Minimum 3 characters required",
                    },
                  }
                )}
              />

              {errors.name && (
                <span className="error">
                  {
                    errors
                      .name
                      .message
                  }
                </span>
              )}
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

              {errors.topic && (
                <span className="error">
                  {
                    errors
                      .topic
                      .message
                  }
                </span>
              )}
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
                    required:
                      "Sub Topic is required",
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
                      {
                        sub.name
                      }
                    </option>
                  )
                )}
              </select>

              {errors.sub_topic && (
                <span className="error">
                  {
                    errors
                      .sub_topic
                      .message
                  }
                </span>
              )}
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
                      "Duration is required",
                    min: {
                      value: 1,
                      message:
                        "Duration must be greater than 0",
                    },
                  }
                )}
              />

              {errors.total_time && (
                <span className="error">
                  {
                    errors
                      .total_time
                      .message
                  }
                </span>
              )}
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
                    value="EASY"
                    {...register(
                      "difficulty"
                    )}
                  />
                  Easy
                </label>

                <label>
                  <input
                    type="radio"
                    value="MEDIUM"
                    {...register(
                      "difficulty"
                    )}
                  />
                  Medium
                </label>

                <label>
                  <input
                    type="radio"
                    value="HARD"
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
                  "wrong_marks",
                  {
                    required: true,
                  }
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
                  "unattempt_marks",
                  {
                    required: true,
                  }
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
                  "correct_marks",
                  {
                    required:
                      "Required",
                    min: {
                      value: 1,
                      message:
                        "Must be greater than 0",
                    },
                  }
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
                  "total_questions",
                  {
                    required:
                      "Required",
                    min: {
                      value: 1,
                      message:
                        "Minimum 1 question",
                    },
                  }
                )}
              />
            </div>

            <div>
              <label>
                Total Marks
              </label>

              <input
                type="number"
                {...register(
                  "total_marks",
                  {
                    required:
                      "Required",
                    min: {
                      value: 1,
                      message:
                        "Must be greater than 0",
                    },
                  }
                )}
              />
            </div>
          </div>

          <div className="actions">
            <button
              type="button"
              className="cancel-btn"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="next-btn"
              disabled={
                !isValid ||
                loading
              }
            >
              {loading
                ? "Creating..."
                : "Next"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTestPage;