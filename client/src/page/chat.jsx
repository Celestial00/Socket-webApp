import React, { useEffect, useId, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import io from "socket.io-client";
import { motion } from "framer-motion";

const Soc = io("http://localhost:3300");

export default function Chat() {
  const location = useLocation();
  const [userId, setUserId] = useState(() => {
    let val = localStorage.getItem("UUid");
    return val;
  });
  const [msg, setMsg] = useState(null);
  const [rec, setRec] = useState([]);
  const [uniqueid, setUniqueId] = useState("");

  const { UUID, Name } = location.state || {};

  const getMessage = async () => {
    let validId = userId + "-" + UUID;
    let revId = UUID + "-" + userId;

    const response = await fetch(
      `http://localhost:3300/api/messages?chatIds=${validId},${revId}`
    );

    const results = await response.json();

    setRec(results);
  };

  useEffect(() => {
    Soc.emit("register", { userId });
    setUniqueId(UUID);
    getMessage();
    Soc.on("receive", (fullMessage) => {
      setRec((prev) => [...prev, fullMessage]);
    });
  }, []);

  function handleMessageSent() {
    if (!msg) {
      alert("Message Cannot Be Empty!");
      return;
    }

    Soc.emit("chat", {
      ComId: userId + "-" + UUID,
      id: uniqueid,
      Name: "sheeraz",
      message: msg,
    });
  }

  return (
    <>
      <div className="w-full max-w-7xl h-screen  lg:mx-auto  ">
        <div className="my-10 mx-5 xl:mx-0 ">
          <h1 className=" text-4xl lg:text-5xl font-bold  "> Real Chat App.</h1>
        </div>

        <div className="mb-10 my-10  l:mx-0 flex items-center gap-x-2">
          <div className="rounded-full w-8 h-8 bg-black "></div>
          <span className=" text-xl cursor-pointer" onClick={() => getId()}>
            {Name}
          </span>
        </div>

        <div className=" flex flex-col gap-y-4  ">
          {rec.length === 0 ? (
            <p> No Messages </p>
          ) : (
            rec.map((data, i) => (
              <motion.div
                key={i}
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className={
                  data.From === userId ? "ml-auto mx-4" : "mx-4 lg:mx-0"
                }
              >
                <div className="flex justify-between text-sm text-gray-400 ml-5 items-center ">
                  <h1>{data.Date}</h1>
                </div>

                <div className="bg-black rounded-3xl px-3 mx-3 text-white w-70 lg:w-120">
                  <p className="w-full px-2 p-4">{data.Message}</p>
                </div>
              </motion.div>
            ))
          )}
        </div>

        <div className="pb-24">
    
          
        </div>

        <div className="flex flex-row w-[calc(100%-2rem)] sm:w-full max-w-7xl fixed bottom-5 left-1/2 transform -translate-x-1/2 border-2 border-gray-400 bg-white z-50">
          <input
            onChange={(e) => setMsg(e.target.value)}
            type="text"
            className="flex-1 px-5 focus:outline-0"
          />
          <button
            className="bg-black text-white py-5 px-5 cursor-pointer"
            onClick={handleMessageSent}
          >
            Send.
          </button>
        </div>
      </div>
    </>
  );
}
