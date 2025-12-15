import React from "react";
import IdeationForm from "./IdeationForm";

function Main() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">YouTube Ideation App</h1>
      <div className="max-w-3xl mx-auto">
        <IdeationForm />
      </div>
    </div>
  );
}

export default Main;



