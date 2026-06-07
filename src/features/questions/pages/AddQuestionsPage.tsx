import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import QuestionForm from "../components/QuestionForm";
import QuestionList from "../components/QuestionList";
import { bulkCreateQuestions, updateTestQuestions, } from "../services/questionService";
import type { Question } from "../types/question.types";

const AddQuestionsPage =
    () => {
        const navigate =
            useNavigate();

        const { id } =
            useParams();

        const [
            questions,
            setQuestions,
        ] = useState<
            Question[]
        >([]);

        const addQuestion =
            (
                question: Question
            ) => {
                setQuestions(
                    (
                        prev
                    ) => [
                            ...prev,
                            question,
                        ]
                );
            };

        const deleteQuestion =
            (
                index: number
            ) => {
                setQuestions(
                    (
                        prev
                    ) =>
                        prev.filter(
                            (
                                _,
                                i
                            ) =>
                                i !==
                                index
                        )
                );
            };

        const saveQuestions =
            async () => {
                if (
                    questions.length ===
                    0
                ) {
                    alert(
                        "Minimum 1 question required"
                    );

                    return;
                }

                try {
                    const payload =
                        questions.map(
                            (
                                q
                            ) => ({
                                ...q,
                                test_id:
                                    id,
                            })
                        );

                    const response =
                        await bulkCreateQuestions(
                            payload
                        );

                    const questionIds =
                        response.data.map(
                            (
                                q: any
                            ) => q.id
                        );

                    await updateTestQuestions(
                        id!,
                        questionIds
                    );

                    navigate(
                        `/tests/${id}/preview`
                    );
                } catch (
                error
                ) {
                    console.log(
                        error
                    );
                }
            };

        return (
            <div
                style={{
                    padding:
                        "20px",
                }}
            >
                <h1>
                    Add Questions
                </h1>

                <QuestionForm
                    onAdd={
                        addQuestion
                    }
                />

                <hr />

                <QuestionList
                    questions={
                        questions
                    }
                    onDelete={
                        deleteQuestion
                    }
                />

                <button
                    onClick={
                        saveQuestions
                    }
                >
                    Save &
                    Continue
                </button>
            </div>
        );
    };

export default AddQuestionsPage;