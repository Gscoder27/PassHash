import React, { useEffect, useState } from "react";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { useToast } from "./useToast.jsx";

const Manager = () => {
  const { showToast, ToastContainer } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    site: "",
    username: "",
    password: "",
  });
  const [passwordArray, setPasswordArray] = useState([]);
  const [editIndex, setEditIndex] = useState(null); // Track the index of the item being edited
  const [visiblePasswords, setVisiblePasswords] = useState({});
  // Toggle password visibility for a specific row
  const togglePasswordVisibility = (index) => {
    setVisiblePasswords((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  // Delete a password row with alert
  // Delete a password row with Undo toast
  const deletePassword = (index) => {
    const passwordToDelete = passwordArray[index];
    const newPasswordArray = passwordArray.filter((_, i) => i !== index);

    // Update state and local storage immediately
    setPasswordArray(newPasswordArray);
    localStorage.setItem("passwords", JSON.stringify(newPasswordArray));

    showToast({
      message: "Password deleted",
      type: "success", // Changed to success as validation that action happened
      action: {
        label: "Undo",
        onClick: () => {
          // Restore functionality
          const restoredArray = [...newPasswordArray];
          restoredArray.splice(index, 0, passwordToDelete);
          setPasswordArray(restoredArray);
          localStorage.setItem("passwords", JSON.stringify(restoredArray));
          showToast({ message: "Action undone", type: "info" });
        }
      }
    });
  };

  // Copy to clipboard
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    showToast({
      message: "Copied to clipboard",
      type: "success",
    });
  };

  // Edit handler (placeholder)
  // Edit handler
  const handleEdit = (index) => {
    setForm(passwordArray[index]);
    setEditIndex(index);
    showToast({
      message: "Editing password...",
      type: "info",
    });
  };
  useEffect(() => {
    let passwords = JSON.parse(localStorage.getItem("passwords"));
    let passwordArray = [];
    if (passwords) {
      setPasswordArray(passwords);
    }
  }, []);

  const handleTogglePassword = () => {
    // alert("Password visibility toggled");
    setShowPassword((prev) => !prev);
    // Optional: show toast if desired, but UI update is usually enough. 
    // User asked for "viewing the password" notification, so adding it:
    if (!showPassword) {
      showToast({
        message: "Password visible",
        type: "warning",
        details: "Make sure no one is watching!",
      });
    }
  };

  const savePassword = () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
      let updatedPasswords;

      if (editIndex !== null) {
        // Update existing password
        updatedPasswords = [...passwordArray];
        updatedPasswords[editIndex] = form;
        showToast({
          message: "Password updated successfully",
          type: "success",
        });
        setEditIndex(null); // Reset edit index
      } else {
        // Add new password
        // Get current passwords from localStorage or state (though state is source of truth here)
        updatedPasswords = [...passwordArray, form];
        showToast({
          message: "Password saved",
          type: "success",
        });
      }

      // Update state and localStorage
      setPasswordArray(updatedPasswords);
      localStorage.setItem("passwords", JSON.stringify(updatedPasswords));
      // console.log("Saved password data:", updatedPasswords);

      // Reset form
      setForm({
        site: "",
        username: "",
        password: "",
      });
    } else {
      showToast({
        message: "Error",
        type: "error",
        details: "Password not saved! Please enter valid details.",
      });
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prevForm) => ({ ...prevForm, [id]: value }));
  };

  return (
    <>
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]"></div>
        <div className="absolute left-0 right-0 bottom-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]"></div>
      </div>

      <div className=" mycontainer min-h-screen flex flex-col items-center justify-start pt-10 gap-6">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 text-center">
          <span className="text-green-700">&lt;</span>
          Pass
          <span className="text-green-700">Hash/&gt;</span>
        </h1>
        <p className="text-green-900 text-lg text-center">
          Your own Password Manager
        </p>

        <div className="flex flex-col p-4 text-black-gap-8 w-full max-w-xl">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter website URL"
            className="rounded-full border border-green-500 w-full h-11 p-4 py-1 mb-4"
            name="site"
            type="text"
            id="site"
          />
          <div className="flex flex-col md:flex-row w-full gap-4 mb-4">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="rounded-full border border-green-500 w-full md:w-1/2 p-4 py-1"
              type="text"
              name="username"
              id="username"
            />
            <div className="relative w-full md:w-1/2">
              <input
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                type={showPassword ? "text" : "password"}
                name="password"
                id="password"
                className="w-full rounded-full border border-green-500 px-4 py-2 pr-14 font-mono overflow-x-auto whitespace-nowrap scrollbar-thin scrollbar-thumb-green-400 scrollbar-track-transparent"
              />

              {/* Eye icon */}
              <button
                type="button"
                onClick={handleTogglePassword}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center h-8 w-8 rounded-full hover:bg-green-100"
              >
                <lord-icon
                  src="https://cdn.lordicon.com/dicvhxpz.json"
                  trigger="hover"
                  style={{ width: "20px", height: "20px" }}
                />
              </button>
            </div>
          </div>
          <button
            onClick={savePassword}
            className="flex justify-center gap-2 items-center p-3 mt-4 px-2 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors w-fit self-center border-1 border-green-700"
          >
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              trigger="hover"
              style={{ width: 24, height: 24 }}
            ></lord-icon>
            <span className="ml-2 text-black">{editIndex !== null ? "Update Password" : "Add Password"}</span>
          </button>

        </div>
        <div className="passwords flex flex-col items-center w-full mt-6 px-2">
          <div className="passwords flex flex-col items-center w-full mt-6 px-2">
            <div className="flex w-full max-w-3xl mb-2">
              <h2 className="text-2xl font-bold text-green-600 py-4 border-b-2 border-black inline-block">Your Passwords</h2>
            </div>
            {passwordArray.length > 0 ? (
              <div className="w-full max-w-3xl overflow-x-auto">
                <table className="table-auto w-full border-collapse border border-gray-800 shadow-lg rounded-md text-sm overflow-hidden">
                  <thead className="bg-green-600 text-shadow-white">
                    <tr>
                      <th className="text-center px-2 py-2 whitespace-nowrap">URL</th>
                      <th className="text-center px-2 py-2 whitespace-nowrap">Username</th>
                      <th className="text-center px-2 py-2 whitespace-nowrap">Password</th>
                      <th className="text-center px-2 py-2 whitespace-nowrap">Action</th>
                    </tr>
                  </thead>
                  <tbody className="bg-green-100">
                    {passwordArray.map((item, index) => (
                      <tr key={index}>
                        <td className="text-center px-2 border-white py-2 break-words max-w-[120px]">
                          <div className="flex items-center w-full gap-2">
                            <div className="flex-1 text-center min-w-0 break-all">
                              <a
                                href={item.site.startsWith('http') ? item.site : `https://${item.site}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-700 underline break-all hover:text-blue-900"
                              >
                                {item.site}
                              </a>
                            </div>
                            <button
                              onClick={() => handleCopy(item.site)}
                              className="ml-1 p-1 rounded hover:bg-green-200"
                              title="Copy URL"
                            >
                              <DotLottieReact src="https://lottie.host/0bffc977-db8c-45ed-bc40-b236bfdb6a21/PLiwDKA1j1.lottie" loop autoplay style={{ width: 35, height: 35 }} />
                            </button>
                          </div>
                        </td>
                        <td className="text-center px-2 border-white py-2 break-words max-w-[120px]">
                          <div className="flex items-center w-full gap-2">
                            <div className="flex-1 text-center min-w-0 break-all">
                              <span>{item.username}</span>
                            </div>
                            <button
                              onClick={() => handleCopy(item.username)}
                              className="ml-1 p-1 rounded hover:bg-green-200"
                              title="Copy Username"
                            >
                              <DotLottieReact src="https://lottie.host/0bffc977-db8c-45ed-bc40-b236bfdb6a21/PLiwDKA1j1.lottie" loop autoplay style={{ width: 35, height: 35 }} />
                            </button>
                          </div>
                        </td>
                        <td className="text-center border-white px-2 py-2 max-w-[160px]">
                          <div className="flex items-center w-full gap-2 min-h-[32px]">
                            <div className="flex-1 min-w-0 overflow-x-auto whitespace-nowrap">
                              <span className="font-mono select-all inline-block">
                                {visiblePasswords[index] ? item.password : '••••••••'}
                              </span>
                            </div>
                            <button
                              onClick={() => handleCopy(item.password)}
                              className="ml-1 p-1 rounded hover:bg-green-200"
                              title="Copy Password"
                            >
                              <DotLottieReact src="https://lottie.host/0bffc977-db8c-45ed-bc40-b236bfdb6a21/PLiwDKA1j1.lottie" loop autoplay style={{ width: 35, height: 35 }} />
                            </button>
                            <button
                              onClick={() => togglePasswordVisibility(index)}
                              className="focus:outline-none flex items-center"
                              title={visiblePasswords[index] ? 'Hide Password' : 'Show Password'}
                              style={{ minHeight: '32px' }}
                            >
                              <lord-icon
                                src="https://cdn.lordicon.com/dicvhxpz.json"
                                trigger="hover"
                                style={{ width: '24px', height: '24px', display: 'inline-block', verticalAlign: 'middle' }}
                              ></lord-icon>
                            </button>
                          </div>
                        </td>
                        <td className="px-2 border-white py-2">
                          <div className="flex items-center justify-center h-full gap-2">
                            <button
                              onClick={() => handleEdit(index)}
                              className="text-white p-2 rounded flex items-center justify-center"
                              title="Edit Password"
                              style={{ minWidth: '36px', minHeight: '36px' }}
                            >
                              <lord-icon src="https://cdn.lordicon.com/fikcyfpp.json" trigger="hover" style={{ width: '24px', height: '24px', display: 'block', margin: '0 auto' }}></lord-icon>
                            </button>
                            <button
                              onClick={() => deletePassword(index)}
                              className="text-white p-2 rounded flex items-center justify-center"
                              title="Delete Password"
                              style={{ minWidth: '36px', minHeight: '36px' }}
                            >
                              <lord-icon
                                src="https://cdn.lordicon.com/jzinekkv.json"
                                trigger="hover"
                                style={{ width: '24px', height: '24px', display: 'block', margin: '0 auto' }}
                              ></lord-icon>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <br />
                <br />
                <br />
              </div>
            ) : (
              <p className="text-gray-600 text-lg mt-2">No passwords saved yet.</p>
            )}
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default Manager;
