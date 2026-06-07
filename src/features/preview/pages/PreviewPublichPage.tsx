import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import TestOverview from "../components/TestOverview";

import QuestionPreview from "../components/QuestionPreview";

import {
  fetchQuestions,
  getTestById,
  publishTest,
} from "../services/previewService";

const PreviewPublishPage =
  () => {
    const { id } =
      useParams();

    const navigate =
      useNavigate();

    const [test, setTest] =
      useState<any>(
        null
      );

    const [
      questions,
      setQuestions,
    ] = useState<any[]>(
      []
    );

    const [loading, setLoading] =
      useState(true);

    useEffect(() => {
      loadData();
    }, []);

    const loadData =
      async () => {
        try {
          const testRes =
            await getTestById(
              id!
            );

          setTest(
            testRes.data
          );

          if (
            testRes.data
              .questions
              ?.length
          ) {
            const questionRes =
              await fetchQuestions(
                testRes
                  .data
                  .questions
              );

            setQuestions(
              questionRes.data
            );
          }
        } catch (
          error
        ) {
          console.log(
            error
          );
        } finally {
          setLoading(
            false
          );
        }
      };

    const handlePublish =
      async () => {
        try {
          await publishTest(
            id!
          );

          alert(
            "Test Published Successfully"
          );

          navigate(
            "/dashboard"
          );
        } catch (
          error
        ) {
          console.log(
            error
          );
        }
      };

    if (loading)
      return (
        <h2>
          Loading...
        </h2>
      );

    return (
      <div
        style={{
          padding:
            "20px",
        }}
      >
        <h1>
          Preview &
          Publish
        </h1>

        <div
          style={{
            marginBottom:
              "20px",
          }}
        >
          <button
            onClick={() =>
              navigate(
                `/tests/${id}/edit`
              )
            }
          >
            Edit Test
          </button>

          <button
            onClick={() =>
              navigate(
                `/tests/${id}/questions`
              )
            }
          >
            Edit
            Questions
          </button>
        </div>

        <TestOverview
          test={test}
        />

        <hr />

        <h2>
          Questions
        </h2>

        {questions.map(
          (
            question,
            index
          ) => (
            <QuestionPreview
              key={
                question.id
              }
              question={
                question
              }
              index={
                index
              }
            />
          )
        )}

        <button
          onClick={
            handlePublish
          }
        >
          Publish Test
        </button>
      </div>
    );
  };

export default PreviewPublishPage;