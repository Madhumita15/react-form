
import { useState, type ChangeEvent, type FormEvent } from "react";
import type { FormDataInterface } from "./typescript/interface/form.interface";
import Input from "./components/Input";
import { Pencil, Trash } from "lucide-react";

const App = () => {
  const [studentList, setStudentList] = useState<FormDataInterface[]>([
    {
      rollNo: "1",
      name: "Madhumita Das",
      email: "madhumita@gmail.com",
      phone: "3456789023",
      department: "cse",
    },
    {
      rollNo: "2",
      name: "Sneha Das",
      email: "sneha@gmail.com",
      phone: "4567890242",
      department: "ece",
    },
  ]);

  const [formData, setFormData] = useState<FormDataInterface>({
    rollNo: "",
    name: "",
    email: "",
    phone: "",
    department: "",
  });

  const [isEdit, setIsEdit] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      formData.rollNo === "" ||
      formData.name === "" ||
      formData.phone === "" ||
      formData.email === "" ||
      formData.department === ""
    )
      return;
    if (isEdit !== null) {
      const editStudentList = studentList.map((student) => {
        return student.rollNo === isEdit ? formData : student;
      });
      setStudentList(editStudentList);
      setIsEdit(null);
    } else {
      setStudentList((prev) => [...prev, formData]);
    }
    console.log("formData", formData);
    setFormData({
      rollNo: "",
      name: "",
      email: "",
      phone: "",
      department: "",
    });
  };

  const handleEdit = (student: FormDataInterface) => {
    console.log("edit", student);
    setFormData(student);
    setIsEdit(student.rollNo);
  };

  const handleDelete = (roll: string) => {
    const filteredStudentList = studentList.filter(
      (student) => student.rollNo !== roll
    );
    setStudentList(filteredStudentList);
  };

  return (
    <>
      {/* <TodoList /> */}
      <div className="flex justify-center mt-5">
        <div>
          <form
            className="shadow-md w-[400px] p-4 m-2 rounded-md border-2 border-gray-200"
            onSubmit={handleSubmit}
          >
            <h1 className="text-center text-xl font-bold text-blue-700">
              REGISTRATION FORM
            </h1>
            <div className="mt-5 flex flex-col">
              <label htmlFor="roll" className="font-bold text-lg text-blue-900">
                Roll No
              </label>
              <Input
                name="rollNo"
                placeholder="Enter Roll Number"
                handleChange={handleChange}
                value={formData.rollNo}
                type="text"
                id="roll"
              />
            </div>

            <div className="flex flex-col mt-2">
              <label htmlFor="name" className="font-bold text-lg text-blue-900">
                Name
              </label>
              <Input
                name="name"
                placeholder="Enter name"
                handleChange={handleChange}
                value={formData.name}
                type="text"
                id="name"
              />
            </div>

            <div className="flex flex-col mt-2">
              <label
                htmlFor="email"
                className="font-bold text-lg text-blue-900"
              >
                Email
              </label>
              <Input
                name="email"
                placeholder="Enter email"
                handleChange={handleChange}
                value={formData.email}
                type="text"
                id="email"
              />
            </div>

            <div className="flex flex-col mt-2">
              <label
                htmlFor="phone"
                className="font-bold text-lg text-blue-900"
              >
                Phone No
              </label>
              <Input
                name="phone"
                placeholder="Enter Phone Number"
                handleChange={handleChange}
                value={formData.phone}
                type="text"
                id="phone"
              />
            </div>

            <div className="flex flex-col mt-2 mb-5">
              <label
                htmlFor="department"
                className="font-bold text-lg text-blue-900"
              >
                Department
              </label>
              <Input
                name="department"
                placeholder="Enter Department name"
                handleChange={handleChange}
                value={formData.department}
                type="text"
                id="department"
              />
            </div>

            <button
              className="bg-sky-400 py-2 px-4 text-white rounded-md w-[350px] font-bold text-lg hover:shadow-md hover:shadow-sky-200 hover:bg-sky-500"
              type="submit"
            >
              {isEdit === null ? "Submit" : "Edit"}
            </button>
          </form>
        </div>

        <div className="mt-2">
          {studentList?.map((student, index) => {
            return (
              <div
                key={student.rollNo || index}
                className="border-2 border-gray-200 p-3 rounded-md w-[350px] "
              >
                <h1 className="text-lg">
                  <span className="font-bold">Roll No:</span> {student.rollNo}
                </h1>
                <h1 className="text-lg">
                  <span className="font-bold">Name:</span> {student.name}
                </h1>
                <p className="text-lg">
                  <span className="font-bold">Email:</span> {student.email}
                </p>
                <p className="text-lg">
                  <span className="font-bold">Phone:</span> {student.phone}
                </p>
                <p className="text-lg">
                  <span className="font-bold">Department:</span>{" "}
                  {student.department}
                </p>
                <div className="flex mt-3">
                  <button
                  onClick={() => handleEdit(student)}
                  className="bg-yellow-400 text-md font-bold text-white py-1 px-2 flex items-center gap-2 rounded-md hover:bg-yellow-500"
                >
                  
                  Edit
                  <Pencil className="size-4"/>
                </button>
                <button className="bg-red-500 text-md font-bold text-white py-1 px-2 flex items-center gap-2 rounded-md ml-2 hover:bg-red-600" onClick={() => handleDelete(student.rollNo)}>
                  Delete
                  <Trash className="size-4" />
                </button>
                </div>
                
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default App;
