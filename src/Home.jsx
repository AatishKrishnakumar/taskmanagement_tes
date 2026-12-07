
import axios from "axios";
import React, { useEffect, useState } from "react";

const Home = () => {
  const [first, setFirst] = useState({
    name:"",
    designation:"",
    title: "",
    description: "",
    status: "Pending"
  });

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    getData();
  }, []);

  const postData = async () => {
    try {
      let apiResponse = await axios.post(
        "http://localhost:3000/tasks",
        first
      );

      if (apiResponse.status === 201) {
        alert("Task Added");

        setFirst({
            name:"",
            designation:"",
          title: "",
          description: "",
          status: "Pending"
        });

        get();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getData = async () => {
    try {
      let apiResponse = await axios.get(
        "http://localhost:3000/tasks"
      );

      if (apiResponse.status === 200) {
        setData(apiResponse.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteData = async (id) => {
    try {
      let apiResponse = await axios.delete(
        `http://localhost:3000/tasks/${id}`
      );

      if (apiResponse.status === 200) {
        alert("Task Deleted");
        getData();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const filteredData = data
    ?.filter((each) =>
      each.title?.toLowerCase().includes(search.toLowerCase())
    )
    .filter((each) =>
      filter === "All" ? true : each.status === filter
    );

  return (
    <div className="bg-slate-100 min-h-screen p-5">

      <h1 className="text-3xl font-bold text-center mb-8">
        Task Management System
      </h1>

      <div className="bg-white max-w-2xl mx-auto p-6 rounded-xl">

        <h2 className="text-xl font-bold mb-5">
          Add New Task
        </h2>

        <div className="flex flex-col gap-4">

          <input
            className="border p-3 rounded-lg"
            placeholder="Task Title"
            value={first.title}
            onChange={(e) =>
              setFirst({ ...first, title: e.target.value })
            }
          />

          <textarea
            className="border p-3 rounded-lg"
            placeholder="Task Description"
            value={first.description}
            onChange={(e) =>
              setFirst({ ...first, description: e.target.value })
            }
          />

        </div>

      </div>

      </div>
  );
};

export default Home;
