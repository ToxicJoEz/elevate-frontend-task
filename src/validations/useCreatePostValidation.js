import * as Yup from "yup";

export const createPostSchema = Yup.object().shape({
  title: Yup.string()
    .trim()
    .required("Post title is required")
    .min(3, "Title must be at least 3 characters")
    .max(32, "Title must be less than 32 characters"),

  body: Yup.string()
    .trim()
    .required("Post body is required")
    .min(60, "Body must be at least 60 characters long")
    .max(5000, "Body is too long"),

  author: Yup.string()
    .required("Please select an author for the post")
});
