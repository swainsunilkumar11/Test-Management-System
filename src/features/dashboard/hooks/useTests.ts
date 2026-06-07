import { useEffect, useState } from "react";
import { getAllTests } from "../../tests/services/testService";
import type { Test } from "../../tests/types/test.types";


export const useTests = () => {
  const [tests, setTests] = useState<Test[]>([]);
  const [loading, setLoading] =
    useState(false);

  const fetchTests = async () => {
    try {
      setLoading(true);

      const response =
        await getAllTests();

      setTests(response.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  return {
    tests,
    loading,
    fetchTests,
  };
};