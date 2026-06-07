
import Table from "../../../components/common/Table";
import type { Test } from "../../tests/types/test.types";
import TestRow from "./TestRow";


interface Props {
  tests: Test[];
  onDelete: (
    id: string
  ) => void;
}

const TestTable = ({
  tests,
  onDelete,
}: Props) => {
  return (
    <div className="table-wrapper">
      <Table >
        <thead>
          <tr>
            <th>Name</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tests.map((test) => (
            <TestRow
              key={test.id}
              test={test}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default TestTable;