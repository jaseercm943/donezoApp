import {React, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  FolderOpen,
  SquareCheckBig,
  UserRound,
  Package,
  FileText,
  Wrench,
  Users,
  ChevronRight,
  ChartColumn,
  Banknote,
  MessagesSquareIcon,
  Settings,
  Menu,
  ArrowRight,
} from "lucide-react";

import maosLogo from "../assets/maoslogo.png"; // your logo
import constants from "../Constants/constants"; // your text constants
import { useTranslation } from "react-i18next";


export default function Sidebar() {
  const {t}=useTranslation()
  const [isOpen, setIsOpen] = useState(false); // mobile drawer state

  return (
    <>
      {/* 🔹 Hamburger for mobile */}
      <div className="sm:hidden p-3 bg-gray-700 text-white flex justify-between items-center">
        <img src={maosLogo}  alt="Logo" className="h-4 brightness-0 invert" />
        <button onClick={() => setIsOpen(true)}>
          <Menu className="w-4 h-4" />
        </button>
      </div>

      {/* 🔹 Mobile Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0  bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* 🔹 Sidebar (drawer on mobile, static on desktop) */}
      <div
        className={`
          fixed sm:static top-0 left-0 h-screen bg-gray-800 text-white
          transform transition-transform duration-200 z-50
          w-64
          ${isOpen ? "translate-x-0 " : "-translate-x-full sm:translate-x-0 "}
        `}
      >
        {/* Logo */}
        <div className=" gap- p-4 pt-6">
          <img src={maosLogo} alt="Logo" className="h-6 brightness-0 invert" />
          <span className="  pb-5 text-gray-400 text-[85%]">
          {t('sidebar.marketing')}
          </span>
        </div>

        

        <div className="border border-b-0 border-gray-600 mt-2" />

        <h2 className="ml-5 mt-3 text-[84%] font-normal text-gray-400 ">
          {t("sidebar.Platform")}
        </h2>

        {/* Links */}
        <div className="ml-1 mt-1 md:text-white lg:text-[90%] sm:text-sm md:text-sm font-normal leading-[130%]">
          <SidebarLink icon={<LayoutDashboard className="w-4 h-4" />} text={t("sidebar.Dashboard")} to="/" />
          <SidebarLink icon={<FolderOpen className="w-4 h-4" />} text={t("sidebar.Projects")} to="/projects" />
          <SidebarLink icon={<SquareCheckBig className="w-4 h-4" />} text={t("sidebar.Tasks")} />
          <SidebarLink icon={<UserRound className="w-4 h-4" />} text={t("sidebar.Clients")} />
          <SidebarLink icon={<Package className="w-4 h-4" />} text={t("sidebar.Products")} />
          <SidebarLink icon={<FileText className="w-4 h-4" />} text={t("sidebar.Documents")} />
          <SidebarLink icon={<Wrench className="w-4 h-4" />} text={t("sidebar.Tools")} />
          <SidebarLink
            icon={<Users className="w-4 h-4" />}
            text={t("sidebar.Team")}
            rightIcon={<ChevronRight className="w-4 h-4 ml-auto" />}
          />
          <SidebarLink icon={<ChartColumn className="w-4 h-4" />} text={t("sidebar.Profitability")} />
          <SidebarLink icon={<Banknote className="w-4 h-4" />} text={t("sidebar.Finance")}/>
          <SidebarLink
            icon={<MessagesSquareIcon className="w-4 h-4" />}
            text={t("sidebar.Communication")}
            rightIcon={<ChevronRight className="w-4 h-4 ml-auto" />}
          />
          <SidebarLink icon={<Settings className="w-4 h-4" />} text={t("sidebar.settings")} />
        </div>

        {/* Plan Box */}
        <div className="bg-white rounded-lg border mt-70 p-2.5 mx-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-sm">Plan actual:</span>
            <span className="text-green-500 text-[84%] font-bold rounded-full bg-blue-50 px-2 py-0.5">
              MAOS Core
            </span>
          </div>
          <div className="flex justify-between items-center mt-2 border border-black rounded-md py-2 px-4 text-blue-900 cursor-pointer">
            <span className="font-medium">Cambiar plan</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </div>
        </div>
      </div>
    </>
  );
}

// 🔹 Reusable Sidebar Link Component
function SidebarLink({ icon, text, to, rightIcon }) {
  const baseClass =
    "flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-600 focus:bg-gray-700 cursor-pointer";
  if (to) {
    return (
      <Link to={to} className={baseClass}>
        {icon}
        <span className="sm:inline">{text}</span>
        {rightIcon}
      </Link>
    );
  }
  return (
    <div className={baseClass}>
      {icon}
      <span className=" sm:inline">{text}</span>
      {rightIcon}
    </div>
  );
}
