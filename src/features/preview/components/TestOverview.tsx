interface Props {
  test: any;
}

const TestOverview = ({
  test,
}: Props) => {
  return (
    <div>
      <h2>
        Test Details
      </h2>

      <p>
        <b>Name:</b>{" "}
        {test.name}
      </p>

      <p>
        <b>Subject:</b>{" "}
        {test.subject}
      </p>

      <p>
        <b>Status:</b>{" "}
        {test.status}
      </p>

      <p>
        <b>Total Marks:</b>{" "}
        {
          test.total_marks
        }
      </p>

      <p>
        <b>Total Time:</b>{" "}
        {
          test.total_time
        }{" "}
        mins
      </p>
    </div>
  );
};

export default TestOverview;