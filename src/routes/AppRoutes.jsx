import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "@/pages/Home";
import Error from "@/pages/Error";
import Layout from "@/pages/Layout";
import Post from "@/pages/Post";
import CreatePost from "@/pages/CreatePost";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/post/:id" element={<Post />} />
        <Route path="create" element={<CreatePost />} />
        <Route path="*" element={<Error />} />
      </Route>
    </Routes>
  );
}
