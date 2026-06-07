
import { useNavigate } from "react-router-dom";
import type { Test } from "../../tests/types/test.types";

interface Props {
  test: Test;
  onDelete: (
    id: string
  ) => void;
}

const TestRow = ({
  test,
  onDelete,
}: Props) => {
  const navigate =
    useNavigate();

  return (
    <tr>
      <td>{test.name}</td>

      <td>{test.subject}</td>

      <td>{test.status}</td>

      <td>
        {new Date(
          test.created_at
        ).toLocaleDateString()}
      </td>

      <td className="action-buttons">
        <button
          className="view-btn"
          onClick={() =>
            navigate(`/tests/${test.id}`)
          }
        >
          View
        </button>

        <button
          className="edit-btn"
          onClick={() =>
            navigate(
              `/tests/${test.id}/edit`
            )
          }
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() =>
            onDelete(test.id)
          }
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default TestRow;