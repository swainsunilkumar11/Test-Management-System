import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import MarkingScheme from "./MarkingScheme";
import TopicMultiSelect from "./TopicMultiSelect";
import SubTopicMultiSelect from "./SubTopicMultiSelect";

import {
  getSubjects,
  getTopicsBySubject,
  getSubTopics,
} from "../services/metadataService";

import { createTest } from "../services/testService";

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
  type: string;
  topics: string[];
  sub_topics: string[];
  correct_marks: number;
  wrong_marks: number;
  unattempt_marks: number;
  difficulty: string;
  total_time: number;
  total_marks: number;
  total_questions: number;
}

const TestForm = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<TestFormData>({
    defaultValues: {
      topics: [],
      sub_topics: [],
      correct_marks: 4,
      wrong_marks: -1,
      unattempt_marks: 0,
    },
  });

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [subTopics, setSubTopics] = useState<SubTopic[]>([]);

  const subject = watch("subject");
  const selectedTopics = watch("topics") || [];
  const selectedSubTopics = watch("sub_topics") || [];

  useEffect(() => {
    fetchSubjects();
  }, []);

  useEffect(() => {
    if (subject) {
      fetchTopics(subject);
    }
  }, [subject]);

  useEffect(() => {
    if (selectedTopics.length > 0) {
      fetchSubTopics(selectedTopics);
    } else {
      setSubTopics([]);
    }
  }, [selectedTopics]);

  const fetchSubjects = async () => {
    try {
      const response = await getSubjects();
      setSubjects(response.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchTopics = async (subjectId: string) => {
    try {
      const response = await getTopicsBySubject(subjectId);
      setTopics(response.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchSubTopics = async (topicIds: string[]) => {
    try {
      const response = await getSubTopics(topicIds);
      setSubTopics(response.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const onSubmit = async (data: TestFormData) => {
    try {
      const payload = {
        ...data,
        status: "draft",
      };

      const response = await createTest(payload);

      navigate(
        `/tests/${response.data.id}/questions`
      );
    } catch (error) {
      console.error(error);
      alert("Failed to create test");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Test Name */}
      <div>
        <input
          placeholder="Test Name"
          {...register("name", {
            required: "Test Name is required",
          })}
        />

        {errors.name && (
          <p>{errors.name.message}</p>
        )}
      </div>

      {/* Subject */}
      <div>
        <select
          {...register("subject", {
            required: "Subject is required",
          })}
        >
          <option value="">
            Select Subject
          </option>

          {subjects.map((item) => (
            <option
              key={item.id}
              value={item.id}
            >
              {item.name}
            </option>
          ))}
        </select>
      </div>

      {/* Test Type */}
      <div>
        <select
          {...register("type", {
            required: true,
          })}
        >
          <option value="">
            Select Type
          </option>

          <option value="practice">
            Practice
          </option>

          <option value="mock">
            Mock Test
          </option>
        </select>
      </div>

      {/* Difficulty */}
      <div>
        <select
          {...register("difficulty")}
        >
          <option value="">
            Select Difficulty
          </option>

          <option value="easy">
            Easy
          </option>

          <option value="medium">
            Medium
          </option>

          <option value="hard">
            Hard
          </option>
        </select>
      </div>

      {/* Topics */}
      <TopicMultiSelect
        topics={topics}
        selected={selectedTopics}
        onChange={(value) =>
          setValue("topics", value)
        }
      />

      {/* Sub Topics */}
      <SubTopicMultiSelect
        subTopics={subTopics}
        selected={selectedSubTopics}
        onChange={(value) =>
          setValue("sub_topics", value)
        }
      />

      {/* Marking Scheme */}
      <MarkingScheme
        register={register}
      />

      {/* Total Time */}
      <input
        type="number"
        placeholder="Total Time (Minutes)"
        {...register("total_time", {
          valueAsNumber: true,
        })}
      />

      {/* Total Marks */}
      <input
        type="number"
        placeholder="Total Marks"
        {...register("total_marks", {
          valueAsNumber: true,
        })}
      />

      {/* Total Questions */}
      <input
        type="number"
        placeholder="Total Questions"
        {...register(
          "total_questions",
          {
            valueAsNumber: true,
          }
        )}
      />

      <button type="submit">
        Next: Add Questions
      </button>
    </form>
  );
};

export default TestForm;