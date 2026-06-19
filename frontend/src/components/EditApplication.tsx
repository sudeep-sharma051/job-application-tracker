import { useState } from "react";
import API from "../api/applicationApi";

type Application = {
  id: string;
  companyName: string;
  jobTitle: string;
  jobType: string;
  status: string;
  appliedDate: string;
  notes?: string;
};

type Props = {
  application: Application;
  closeEdit: () => void;
  refresh: () => void;
};

function EditApplication({ application, closeEdit, refresh }: Props) {
  const [form, setForm] = useState({
    companyName: application.companyName,
    jobTitle: application.jobTitle,
    jobType: application.jobType,
    status: application.status,
    appliedDate: application.appliedDate.slice(0, 10),
    notes: application.notes || "",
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

  const updateApplication = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await API.patch(`/applications/${application.id}`, form);

      alert("Updated successfully");

      await refresh();

      closeEdit();
    } catch (error) {
      console.log(error);

      alert("Update failed");
    }
  };

  return (
    <form onSubmit={updateApplication}>
      <h2>Edit Application</h2>

      <input
        name="companyName"
        value={form.companyName}
        onChange={handleChange}
      />

      <input name="jobTitle" value={form.jobTitle} onChange={handleChange} />

      <select name="status" value={form.status} onChange={handleChange}>
        <option>Applied</option>

        <option>Interviewing</option>

        <option>Offer</option>

        <option>Rejected</option>
      </select>

      <textarea name="notes" value={form.notes} onChange={handleChange} />

      <button type="submit">Save</button>

      <button type="button" onClick={closeEdit}>
        Cancel
      </button>
    </form>
  );
}

export default EditApplication;
