import React, { useEffect, useState } from "react";
import Editor from "./Editor";
import axios from "axios";
import { FaPlus } from "react-icons/fa6";
import { ImCross } from "react-icons/im";
import axiosPublic from "../../../Config/axiosPublic";

const AddProduct = () => {
  const [content, setContent] = useState("");
  const [category, setCategory] = useState([]);
  const [files, setFiles] = useState([]);
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(null);

  useEffect(() => {
    const result = async () => {
      try {
        const response = await axiosPublic.get("/category");
        console.log(response.data);

        setCategory(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    result();
  }, []);

  const handleFileChange = (e) => {
    e.preventDefault();
    const files = e.target.files;
    const arrayFiles = Array.from(files);
    setFiles((prev) => [...prev, ...arrayFiles]);

    const urls = arrayFiles.map((url) => URL.createObjectURL(url));
    setUrls((prev) => [...prev, ...urls]);

    // setFiles(arrayFiles);
    console.log(urls);
  };

  const handleRemoveFiles = (index) => {
    const newUrls = urls.filter((url, idx) => idx !== index);
    const newFiles = files.filter((url, idx) => idx !== index);

    setUrls(newUrls);
    setFiles(newFiles);

    console.log(index);
  };

  const UploadImage = async () => {
    setLoading("Uploading image...");

    const imageUrls = [];

    for (let file of files) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "mern369");

      try {
        const result = await axios.post(
          "https://api.cloudinary.com/v1_1/dyzvmonok/image/upload",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        console.log(result.data);

        imageUrls.push(result.data.url);
      } catch (error) {
        console.log(error);
      }
    }

    return imageUrls;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const description = content;
    const shortDescription = e.target.shortDescription.value;
    const originalPrice = e.target.originalPrice.value;
    const offeredPrice = e.target.offeredPrice.value;
    const category = e.target.category.value;

    console.log({ title, originalPrice, offeredPrice, category, description });

    const imageUrls = await UploadImage();
    setLoading("Adding image...");
    console.log(imageUrls);

    const payload = {
      title,
      description,
      shortDescription,
      originalPrice,
      offeredPrice,
      category,
      imageUrls,
    };

    try {
      const result = await axiosPublic.post("/product", payload);
      console.log(result.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(null);
      e.target.reset();
      setContent("");
      setFiles([]);
      setUrls([]);
    }
  };

  return (
    <div className="p-5">
      <h2 className="text-xl font-semibold">Add new Product</h2>
      <form onSubmit={handleSubmit}>
        <div className="flex w-full justify-between gap-5">
          <div className="mt-5 flex-3">
            <input
              type="text"
              name="title"
              id=""
              placeholder="Product name"
              required
              className="input input-bordered w-full focus:outline-0"
            />

            <textarea
              placeholder="Short Description"
              type="text"
              name="shortDescription"
              className="input h-28 py-2 resize-none text-wrap  mt-5 input-bordered w-full  focus:outline-0"
            />

            {/* editorComponent */}
            <Editor content={content} setContent={setContent} />

            <div className="flex gap-5 mt-5">
              <input
                type="number"
                placeholder="Original Price in taka"
                required
                name="originalPrice"
                className="input input-bordered w-full focus:outline-0"
              />
              <input
                type="number"
                placeholder="Offered Price in taka"
                required
                name="offeredPrice"
                className="input input-bordered w-full focus:outline-0"
              />
            </div>

            <select
              defaultValue="Pick a color"
              name="category"
              required
              className="select focus:outline-0 w-full mt-5"
            >
              <option disabled={true}>Choose a Category</option>
              {category?.map((item, idx) => (
                <option key={idx}>{item.name}</option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-center">
              <label htmlFor="upload-image">
                <div className="w-[300px] flex-col gap-5 flex items-center justify-center bg-base-200 aspect-square">
                  <FaPlus className="text-5xl" />
                  <h2 className="text-xl font-semibold">Upload Images</h2>
                </div>
              </label>

              <input
                //   multiple attribute use for multiple image ekshate select kore input tag e input korte parbo
                //   image / * use for all image format support korbe

                multiple
                className="hidden"
                id="upload-image"
                required
                accept="image/*"
                type="file"
                onChange={handleFileChange}
              />
            </div>

            <div className=" grid grid-cols-3 gap-1 h-[350px] overflow-y-auto mt-5 items-start content-start">
              {urls.map((url, index) => (
                <div key={index} className="relative">
                  <img
                    src={url}
                    alt=""
                    className="w-[90px] object-cover h-[90px]"
                  />{" "}
                  <ImCross
                    onClick={() => handleRemoveFiles(index)}
                    className="text-red-600 absolute cursor-pointer top-0 right-4"
                  />
                </div>
              ))}
            </div>

            <div className="flex  justify-center  mt-1 mb-3">
              <button className="btn bg-p " type="submit">
                {loading ? loading : "Submit"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
