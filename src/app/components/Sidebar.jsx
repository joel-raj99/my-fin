"use client";
import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaTachometerAlt,
  FaMoneyBillWave,
  FaChartLine,
  FaPiggyBank,
  FaCalculator,
  FaFileAlt,
  FaChartPie,
  FaFirstAid,
  FaBullseye,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [activeItem, setActiveItem] = useState(null); // NEW

  const toggleSubmenu = (menuName) => {
    setOpenMenu(openMenu === menuName ? null : menuName);
  };

  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt />, link: "" },
    {
      name: "Financial",
      icon: <FaMoneyBillWave />,
      submenu: [
        { name: "Income", icon: <FaMoneyBillWave />, link: "#" },
        { name: "Expense", icon: <FaMoneyBillWave />, link: "#" },
        { name: "Saving", icon: <FaPiggyBank />, link: "#" },
        { name: "Investment Plan", icon: <FaChartLine />, link: "#" },
      ],
    },
    {
      name: "Tools",
      icon: <FaCalculator />,
      submenu: [
        { name: "Financial App Calculator", icon: <FaCalculator />, link: "#" },
        { name: "Report", icon: <FaFileAlt />, link: "#" },
        { name: "Chart", icon: <FaChartPie />, link: "#" },
      ],
    },
    {
      name: "Trackers & Goals",
      icon: <FaBullseye />,
      submenu: [
        { name: "Emergency Fund Tracker", icon: <FaFirstAid />, link: "#" },
        { name: "Future Goals", icon: <FaBullseye />, link: "#" },
      ],
    },
  ];

  return (
    <div className="flex">
      {/* Mobile Toggle */}
      <div className="lg:hidden p-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-700 text-2xl"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-[#0150FF] text-white w-64 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 transition-transform duration-300 z-50`}
      >
        <div className="p-4 ml-4 text-xl font-bold border-b border-blue-800 capitalize">
          MyFinapp
        </div>

        <nav className="flex flex-col p-4 space-y-2">
          {menuItems.map((item, idx) => (
            <div key={idx}>
              {!item.submenu ? (
                <a
                  href={item.link}
                  onClick={() => setActiveItem(item.name)}
                  className={`flex items-center space-x-3 p-2 rounded-md transition ${
                    activeItem === item.name
                      ? "bg-blue-700"
                      : "hover:bg-blue-800"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </a>
              ) : (
                <div>
                  <button
                    onClick={() => toggleSubmenu(item.name)}
                    className={`flex items-center justify-between w-full p-2 rounded-md transition ${
                      activeItem === item.name
                        ? "bg-blue-700"
                        : "hover:bg-blue-800"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span>{item.icon}</span>
                      <span>{item.name}</span>
                    </div>
                    {openMenu === item.name ? (
                      <FaChevronUp className="text-sm" />
                    ) : (
                      <FaChevronDown className="text-sm" />
                    )}
                  </button>

                  {/* Submenu */}
                  {openMenu === item.name && (
                    <div className="pl-8 mt-1 space-y-1">
                      {item.submenu.map((sub, subIdx) => (
                        <a
                          key={subIdx}
                          href={sub.link}
                          onClick={() => setActiveItem(sub.name)}
                          className={`flex items-center space-x-2 p-2 rounded-md transition text-sm ${
                            activeItem === sub.name
                              ? "bg-blue-700"
                              : "hover:bg-blue-700"
                          }`}
                        >
                          <span>{sub.icon}</span>
                          <span>{sub.name}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Overlay for Mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black opacity-50 lg:hidden"
        ></div>
      )}
    </div>
  );
}
