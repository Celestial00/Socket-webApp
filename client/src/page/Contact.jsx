import React from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Contact() {
  return (
    <div className=" w-full max-w-7xl mx-auto h-screen  ">
      <div className="">
        <div className="my-10 mx-5 xl:mx-0 ">
          <h1 className=" text-4xl lg:text-5xl font-bold  "> Real Chat App.</h1>
        </div>

        <span className=" text-xl cursor-pointer">Your Contacts</span>

        <div className="my-10 flex flex-col gap-y-4">
          <Link
            to={"/chat"}
            state={{ UUID: "418a3331-3b37-4dbb-898b-5f114b0992b4", Name: "Sam" }}
          >
            <div className=" flex items-center justify-between border-b-1 border-gray-300 gap-x-4 w-full p-2 ">
              <div className="flex place-items-center gap-x-4">
                <div className=" w-10 h-10 rounded-full bg-black"></div>
                <div className="">
                  <p className="text-3xl">Sam</p>
                  <p className="text-sm text-gray-500"> some text </p>
                </div>
              </div>

              <div className="">
                <p className="text-sm text-gray-500">Date</p>
              </div>
            </div>
          </Link>

          <Link
            to={"/chat"}
            state={{ UUID: "7f67a2d8-e983-483c-9e7a-664cc4c17e35", Name: "Dam" }}
          >
            <div className=" flex items-center justify-between  border-b-1 border-gray-300 gap-x-4 w-full p-2 ">
              <div className="flex place-items-center gap-x-4">
                <div className=" w-10 h-10 rounded-full bg-black"></div>
                <div className="">
                  <p className="text-3xl">Dam</p>
                  <p className="text-sm text-gray-500"> some text </p>
                </div>
              </div>

              <div className="">
                <p className="text-sm text-gray-500">Date</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
