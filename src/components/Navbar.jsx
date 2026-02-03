import React from 'react'
import { useState } from "react";
import SlideUpPanel from "./SlideUpPanel";

const Navbar = () => {
  const [activePanel, setActivePanel] = useState(null);

  const handleOpen = (panelName) => {
    setActivePanel(panelName);
  };

  const handleClose = () => {
    setActivePanel(null);
  };

  return (
    <>
      <nav className='bg-slate-800 text-white flex'>
        <div className="mycontainer flex justify-between items-center px-4 py-5 h-14">
          <div className="Logo font-bold text-white text-2xl">
            <span className='text-green-700'>&lt;</span>
            Pass
            <span className='text-green-700'>Hash/&gt;</span>
          </div>
          <ul>
            <li className='flex gap-4'>
              <button className='hover:font-bold' onClick={() => handleOpen('home')}>Home</button>
              <button className='hover:font-bold' onClick={() => handleOpen('about')}>About</button>
              <button className='hover:font-bold' onClick={() => handleOpen('contact')}>Contact</button>
            </li>
          </ul>
        </div>
      </nav>

      <SlideUpPanel
        open={activePanel === "home"}
        onClose={handleClose}
        title="Home"
      >
        <div className="space-y-4">
          <h3 className="text-lg font-bold">Welcome to PassHash</h3>
          <p>Your secure password manager.</p>
        </div>
      </SlideUpPanel>

      <SlideUpPanel
        open={activePanel === "about"}
        onClose={handleClose}
        title="About"
      >
        <div className="space-y-4">
          <h3 className="text-lg font-bold">About PassHash</h3>
          <p>PassHash is a simple and secure password manager built with React and Tailwind CSS.</p>
          <p>It stores your passwords locally in your browser's local storage.</p>
        </div>
      </SlideUpPanel>

      <SlideUpPanel
        open={activePanel === "contact"}
        onClose={handleClose}
        title="Contact"
      >
        <div className="space-y-4">
          <h3 className="text-lg font-bold">Contact Us</h3>
          <p>Have questions or feedback? Reach out to us!</p>
          <p>Email: <a href="mailto:support@passhash.com" className="text-blue-600 underline">support@passhash.com</a></p>
        </div>
      </SlideUpPanel>
    </>
  )
}

export default Navbar