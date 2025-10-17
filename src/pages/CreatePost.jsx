import React from "react";
import NoteIcon from "@/assets/note.svg";
import { useFormik } from "formik";
import { createPostSchema } from "@/validations/useCreatePostValidation";
import axios from "axios";
import { toast } from "sonner";
import checkIcon from "@/assets/check.svg";
import { useNavigate } from "react-router-dom";

export default function CreatePost() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      title: "",
      body: "",
      author: "",
    },
    validationSchema: createPostSchema,
    onSubmit: async (values) => {
      try {
        const response = await axios.post(
          "https://jsonplaceholder.typicode.com/posts",
          {
            title: values.title,
            body: values.body,
            userId: values.author,
          }
        );
        toast(
          <div className="flex items-center gap-3">
            <img src={checkIcon} alt="ok" />
            <div>
              <div>A new post has been successfully created!</div>
            </div>
          </div>,
          {
            className: "success-toast",
          }
        );

        setTimeout(() => {
          navigate("/");
        }, 2000);
      } catch (error) {
        toast.error(`Failed to create post: ${error.message}`);
      }
    },
  });

  return (
    <div className="create-post mt-6 rounded-2xl">
      {/* Header */}
      <div className="create-post-header flex justify-between">
        <div className="flex gap-2">
          <img src={NoteIcon} alt="Note Icon" />
          <h1 className="text-xl">Create a New Post</h1>
        </div>
      </div>
      {/* Create Post Form */}
      <div className="p-6">
        <div className="create-post-form">
          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
            {/* Title */}
            <div className="flex flex-col gap-2">
              <label htmlFor="title">Title</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="Enter Post Title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.title && formik.errors.title && (
                <p className="creat-post-error">ⓘ {formik.errors.title}</p>
              )}
            </div>

            {/* Body */}
            <div className="flex flex-col gap-2">
              <label htmlFor="body">Body</label>
              <textarea
                id="body"
                name="body"
                placeholder="Enter Post Body"
                rows="6"
                className="resize-none"
                value={formik.values.body}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              ></textarea>
              {formik.touched.body && formik.errors.body && (
                <p className="creat-post-error">ⓘ {formik.errors.body}</p>
              )}
            </div>

            {/* Author */}
            <div className="flex flex-col gap-2">
              <label htmlFor="author">Author</label>
              <select
                id="author"
                name="author"
                value={formik.values.author}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="custom-select-arrow"
              >
                <option value="" disabled>
                  Select Author
                </option>
                <option value="1">Leanne Graham</option>
                <option value="2">Ervin Howell</option>
                <option value="3">Clementine Bauch</option>
              </select>
              {formik.touched.author && formik.errors.author && (
                <p className="creat-post-error">ⓘ {formik.errors.author}</p>
              )}
            </div>

            {/* Submit */}
            <div className="flex justify-end mt-8">
              <button type="submit" className="cursor-pointer">
                Create Post
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
