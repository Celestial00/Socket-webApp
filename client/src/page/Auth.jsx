import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const nav = useNavigate();
  const [Auth, setAuth] = useState(true);
  const [loginData, setLoginData] = useState({
    Name: "",
    Password: "",
  });

  const [registerData, setRegisterData] = useState({
    Name: "",
    Email: "",
    Password: "",
  });

  useEffect(() => {
    if (localStorage.getItem("UUid") !== null) {
      nav("/contact");
    }
  }, []);

  const HandleLoginChange = (e) => {
    const { name, value } = e.target;

    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const HandleRegisterChange = (e) => {
    const { name, value } = e.target;

    setRegisterData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const HandleLoginSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3300/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Name: loginData.Name.toLowerCase(),
          Password: loginData.Password,
        }),
      });

      const res = await response.json();

      if (res.res === "ok") {
        localStorage.setItem("UUid", res.UUid);
        nav("/contact");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const HandleRegisterSubmit = async (e) => {
    e.preventDefault();

    if (!registerData.Email.toLowerCase().includes("@gmail.com")) {
      alert("Invalid Email");
      return;
    }
    const response = await fetch("http://localhost:3300/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        Name: registerData.Name.toLowerCase(),
        Email: registerData.Email.toLowerCase(),
        Password: registerData.Password,
      }),
    });

    const results = await response.json();
    console.log(results);
  };

  return (
    <div className="w-full  max-w-7xl mx-auto h-screen  flex items-center">
      <div className="flex w-full flex-col gap-y-8">
        <div className="">
          <h1 className="text-5xl font-bold ">
            {" "}
            {Auth ? "Login." : "Register."}
          </h1>
        </div>

        {/* Form For Login and Sign up */}

        {Auth ? (
          <div className="flex flex-col  gap-y-2">
            <input
              name="Name"
              type="text"
              value={loginData.Name}
              onChange={HandleLoginChange}
              className="border-2 border-gray-400  w-full py-3 px-3"
              placeholder="User Name "
            />
            <input
              name="Password"
              type="password"
              value={loginData.Password}
              onChange={HandleLoginChange}
              className="border-2 border-gray-400  w-full py-3 px-3"
              placeholder="Password "
            />

            <div
              className="border-2 bg-black text-white cursor-pointer w-full py-3 px-3"
              onClick={HandleLoginSubmit}
            >
              <p>Login</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col  gap-y-2">
            <input
              name="Name"
              type="text"
              value={registerData.Name}
              onChange={HandleRegisterChange}
              className="border-2 border-gray-400  w-full py-3 px-3"
              placeholder="User Name "
            />
            <input
              name="Email"
              type="Email"
              value={registerData.Email}
              onChange={HandleRegisterChange}
              className="border-2 border-gray-400  w-full py-3 px-3"
              placeholder="Email"
            />
            <input
              name="Password"
              type="password"
              value={registerData.Password}
              onChange={HandleRegisterChange}
              className="border-2 border-gray-400  w-full py-3 px-3"
              placeholder="Password "
            />

            <div
              className="border-2 bg-black text-white cursor-pointer w-full py-3 px-3"
              onClick={HandleRegisterSubmit}
            >
              <p>Register</p>
            </div>
          </div>
        )}

        {/* form changer */}

        <div
          className="w-full flex justify-between items-center "
          onClick={() => setAuth((prev) => !prev)}
        >
          {Auth ? (
            <p className=" hover:underline cursor-pointer ">
              Need To Register ?
            </p>
          ) : (
            <p className=" hover:underline cursor-pointer ">
              Already Register login here{" "}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
