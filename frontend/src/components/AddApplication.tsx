import { useState } from "react";
import API from "../api/applicationApi";

type Props = {
  refresh: () => void;
};

function AddApplication({ refresh }: Props) {
  const [form, setForm] = useState({
    companyName: "",
    jobTitle: "",
    jobType: "Internship",
    status: "Applied",
    appliedDate: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };

  const submitApplication = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await API.post("/applications", form);

      alert("Application added");

      refresh();

      setForm({
        companyName: "",
        jobTitle: "",
        jobType: "Internship",
        status: "Applied",
        appliedDate: "",
        notes: "",
      });
    } catch (error) {
      console.log(error);

      alert("Failed to add application");
    }
  };

  return (
    <form onSubmit={submitApplication}>
      <h2>Add Application</h2>

      <input
        name="companyName"
        placeholder="Company Name"
        value={form.companyName}
        onChange={handleChange}
      />

      <input
        name="jobTitle"
        placeholder="Job Title"
        value={form.jobTitle}
        onChange={handleChange}
      />

      <select name="jobType" value={form.jobType} onChange={handleChange}>
        <option>Internship</option>

        <option>FullTime</option>

        <option>PartTime</option>
      </select>

      <select name="status" value={form.status} onChange={handleChange}>
        <option>Applied</option>

        <option>Interviewing</option>

        <option>Offer</option>

        <option>Rejected</option>
      </select>

      <input
        type="date"
        name="appliedDate"
        value={form.appliedDate}
        onChange={handleChange}
      />

      <textarea
        name="notes"
        placeholder="Notes"
        value={form.notes}
        onChange={handleChange}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default AddApplication;
