
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const EditTask = () => {
  const [date, setDate] = useState({
    title: "",
    description: "",
    status: "Pending"
  });

  useEffect(() => {
    get();
  }, []);

  const get = async () => {
    try {
      let apiResponse = await axios.get(
        `http://localhost:3000/tasks/${id}`
      );

      if (apiResponse.status === 200) {
        setDate(apiResponse.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onEditClick = async () => {
    try {
      let apiResponse = await axios.put(
        `http://localhost:3000/tasks/${id}`,
        date
      );

      if (apiResponse.status === 200) {
        alert("Task Updated");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen flex items-center justify-center p-5">

      <div className="bg-white p-6 rounded-xl w-full">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Edit Task
        </h1>

        <div className="flex flex-col gap-4">

          <input
            className="border p-3 rounded-lg"
            placeholder="Write the 
            Title"
            value={date.title}
            onChange={(e) =>
              setDate({ ...date, title: e.target.value })
            }
          />

          <textarea
            className="border p-3 rounded-lg"
            placeholder="Task Description"
            value={date.description}
            onChange={(e) =>
              setDate({ ...date, description: e.target.value })
            }
          />

        </div>

      </div>

    </div>
  );
};

export default EditTask;
