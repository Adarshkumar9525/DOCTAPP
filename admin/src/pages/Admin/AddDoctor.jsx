


import React, { useContext, useState } from "react";
import { assets } from "../../assets_admin/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-hot-toast";
import axios from "axios";

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("1 Year");
  const [fee, setFee] = useState("");
  const [speciality, setSpeciality] = useState("General physician");
  const [education, setEducation] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [about, setAbout] = useState("");

  const { backendUrl, token } = useContext(AdminContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (!docImg) {
        return toast.error("Please upload doctor image");
      }

      const formData = new FormData();
      formData.append("image", docImg);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("speciality", speciality);
      formData.append("experience", experience);
      formData.append("fees", fee);                 // ✅ backend match
      formData.append("degree", education);         // ✅ backend match
      formData.append("about", about);
      formData.append("address.line1", address1);   // ✅ backend match
      formData.append("address.line2", address2);   // ✅ backend match

      // 🔍 DEBUG (optional but helpful)
      console.log("===== FORM DATA =====");
      formData.forEach((v, k) => console.log(k, v));

      const { data } = await axios.post(
        `${backendUrl}/api/admin/add-doctor`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        toast.success(data.message);

        // reset form
        setDocImg(null);
        setName("");
        setEmail("");
        setPassword("");
        setExperience("1 Year");
        setFee("");
        setSpeciality("General physician");
        setEducation("");
        setAddress1("");
        setAddress2("");
        setAbout("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log("Add doctor error:", error.response?.data || error.message);
      toast.error("Failed to add doctor");
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="m-5 w-full flex justify-center">
      <div className="w-full max-w-5xl">
        <p className="mb-3 text-lg font-medium">Add Doctor</p>

        <div className="bg-white px-8 py-8 border rounded max-h-[80vh] overflow-y-auto">
          {/* Upload Image */}
          <div className="mb-6 flex items-center gap-6">
            <label htmlFor="doc-img" className="cursor-pointer">
              <img
                src={
                  docImg ? URL.createObjectURL(docImg) : assets.upload_area
                }
                alt=""
                className="w-32 h-32 object-cover rounded-full border"
              />
            </label>
            <input
              type="file"
              id="doc-img"
              hidden
              onChange={(e) => setDocImg(e.target.files[0])}
            />
            <p className="text-sm text-gray-500">
              Upload Image <br /> picture
            </p>
          </div>

          {/* FORM GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p>Doctor Name</p>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <p>Doctor Email</p>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <p>Password</p>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <p>Experience</p>
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full border p-2 rounded"
              >
                <option>1 Year</option>
                <option>2 Years</option>
                <option>3 Years</option>
                <option>4 Years</option>
                <option>5 Years</option>
                <option>6 Years</option>
                <option>7 Years</option>
                <option>8 Years</option>
                <option>9 Years</option>
                <option>10 Years</option>
              </select>
            </div>

            <div>
              <p>Fee</p>
              <input
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                type="number"
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <p>Speciality</p>
              <select
                value={speciality}
                onChange={(e) => setSpeciality(e.target.value)}
                className="w-full border p-2 rounded"
              >
                <option value="General physician">General physician</option>
                <option value="Gynecologist">Gynecologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Pediatrician">Pediatrician</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Gastroenterologist">Gastroenterologist</option>
                <option value="Hydroseal">Hydroseal</option>

              </select>
            </div>

            <div>
              <p>Education</p>
              <input
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                type="text"
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <p>Address</p>
              <input
                value={address1}
                onChange={(e) => setAddress1(e.target.value)}
                type="text"
                placeholder="Address Line 1"
                className="w-full border p-2 rounded mb-2"
              />
              <input
                value={address2}
                onChange={(e) => setAddress2(e.target.value)}
                type="text"
                placeholder="Address Line 2"
                className="w-full border p-2 rounded"
              />
            </div>
          </div>

          <div className="mt-4">
            <p>About Doctor</p>
            <textarea
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              rows="5"
              className="w-full border p-2 rounded"
            />
          </div>

          <button
            type="submit"
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded"
          >
            Add Doctor
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddDoctor;
