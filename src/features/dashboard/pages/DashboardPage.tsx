import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import Loader from "../../../components/common/Loader";

import SearchBar from "../components/SearchBar";
import TestTable from "../components/TestTable";

import ConfirmModal from "../../../components/common/ConfirmModal";

import { useTests } from "../hooks/useTests";

import { deleteTest } from "../../tests/services/testService";
import "../../../styles/dashboard.css"

const DashboardPage = () => {
  const navigate =
    useNavigate();

  const {
    tests,
    loading,
    fetchTests,
  } = useTests();

  const [search, setSearch] =
    useState("");

  const [selectedId, setSelectedId] =
    useState("");

  const [open, setOpen] =
    useState(false);

  const filteredTests =
    useMemo(() => {
      return tests.filter((test) =>
        test.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
      );
    }, [tests, search]);

  const handleDelete =
    async () => {
      try {
        await deleteTest(
          selectedId
        );

        fetchTests();

        setOpen(false);
      } catch (error) {
        console.log(error);
      }
    };

  if (loading)
    return <Loader />;

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Tests</h1>
          <p>Manage all your tests</p>
        </div>

        <button
          className="create-btn"
          onClick={() =>
            navigate("/tests/create")
          }
        >
          + Create New Test
        </button>
      </div>

      <div className="table-card">
        <SearchBar
          value={search}
          onChange={setSearch}
        />

        <TestTable
          tests={filteredTests}
          onDelete={(id) => {
            setSelectedId(id);
            setOpen(true);
          }}
        />
      </div>

      <ConfirmModal
        open={open}
        title="Delete this test?"
        onClose={() => setOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default DashboardPage;