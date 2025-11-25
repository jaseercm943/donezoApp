import React, { useEffect, useRef, useState } from "react";
import constants from "../Constants/constants";
import HeaderDropDown from "./HeaderDropDown";
import { PanelLeft, Search, Plus, Globe, User, UserCheck, Coins, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Popover } from "@radix-ui/react-popover";

import { useTranslation } from "react-i18next";

function Header({ isShowSidebar, setisShowSidebar, setIsOpen, isOpen }) {
    const { t, i18n } = useTranslation();
    const [currentLang, setCurrentLang] = useState(i18n.language || "en");

    const [dropDownOpen, setDropDownOpen] = useState(false);
    const [englishLang, setEnglishLang] = useState(false);

    const [espanyolLang, setEspanyolLang] = useState(false);

    const [open, setOpen] = useState(false);

    const dropdownRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropDownOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const showSidebar = () => {
        setisShowSidebar(true);
    };

    const noshowSidebar = () => {
        setisShowSidebar(false);
    };

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        localStorage.setItem("i18nextLng", lng)
        setCurrentLang(lng);
        setOpen(false)
    };

    return (
        <div>
            <nav className="flex items-center justify-between pl-3 pt-1 pr-5 bg-white mt-2 relative " ref={dropdownRef}>
                {/* Left Section */}
                <div className="flex items-center gap-3">
                    {/* Sidebar Toggle */}
                    {
                        <button
                            onClick={isShowSidebar ? noshowSidebar : showSidebar}
                            className="cursor-pointer p-2 rounded-md hover:bg-gray-100 ml-3"
                        >
                            <PanelLeft className="w-4 h-4 text-gray-800" />
                        </button>
                    }

                    {/* Page Title */}
                    <span className="text-md font-medium text-gray-600 hidden sm:inline">
                        {t("sidebar.Projects")}
                    </span>

                    {/* Dropdown (Projects filter, etc.) */}
                    <HeaderDropDown />
                </div>

                {/* Middle Section (Search) */}
                <div className="hidden md:flex lg:flex relative items-center w-64 ml-140">
                    <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400 " />
                    <input
                        type="text"
                        className="w-full bg-gray-100 rounded-lg pl-9 pr-3 py-2 text-sm placeholder:text-gray-400  focus:ring-2 focus:ring-red-200 outline-none"
                        placeholder={t('header.inputPlaceholder')}
                    />
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-3">
                    {/* Add Button */}
                    <button className="flex items-cente rounded-md shadow bg-orange-600 text-white pl-4 pr-4 pt-1.5 pb-1.5 hover:bg-orange-700">
                        <Plus className="w-4 h-4 mt-1" />
                        <span className="ml-1 mt-1 text-sm font-medium hidden sm:inline">
                            {t('header.redButton')}
                        </span>
                    </button>

                    {/* Language Selector */}
                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                            <Button variant="" className="border border-gray-300 shadow-b-1 w-9">
                                <Globe className="w-4 h-4" />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-28 bg-white mr-19 border border-gray-300 pl-1 pt-1 pr-1 pb-1 font-normal">
                            <button
                                onClick={() => changeLanguage("en")}
                                className={`cursor-pointer ${
                                    currentLang === "en"
                                        ? "bg-red-200 text-red-500 hover:bg-blue-800 hover:text-white"
                                        : "hover:bg-blue-800 hover:text-white"
                                } pr-11 pl-2 rounded-sm pt-1 pb-1`}
                            >
                                {t('Languages.English')}
                            </button>
                            <button
                                onClick={() => changeLanguage("es")}
                                className={`cursor-pointer ${
                                    currentLang === "es"
                                        ? "bg-red-200 text-red-500 hover:bg-blue-800 hover:text-white"
                                        : "hover:bg-blue-800 hover:text-white"
                                } pr-8 pl-2 rounded-sm pt-1 pb-1`}
                            >
                                {t('Languages.Espanyol')}
                            </button>
                        </PopoverContent>
                    </Popover>

                    {/* Employee Name (hide on small screens) */}
                    <button className="hidden sm:inline text-sm font-medium cursor-pointer">
                        {t('')}
                    </button>

                    {/* Notification Badge */}
                    <button className="ml-1 w-6 h-6 flex items-center justify-center rounded-full text-white bg-orange-600 text-xs font-medium">
                        {constants.ProfileDropDown.number}
                    </button>

                    {/* Profile Section */}
                    <button
                        className="cursor-pointer rounded-full w-8 h-8 bg-gray-300 border-none text-[95%] text-gray-800 font-medium flex items-center justify-center"
                        onClick={() => setDropDownOpen(!dropDownOpen)} // toggle in one line
                    >
                        {constants.ProfileDropDown.profileSymbol}
                    </button>
                    {dropDownOpen && (
                        <div
                            className="absolute right-3 top-10 mt-2 w-60 sm:w-64 md:w-72 bg-white z-50 border border-gray-300 rounded-md shadow-md p-2
                        max-w-[90vw] sm:max-w-sm md:max-w-md"
                        >
                            {/* Profile Info */}
                            <div className="pl-3 pt-2">
                                <h4 className="font-black truncate">{constants.ProfileDropDown.profileName}</h4>
                                <p className="text-gray-500 text-sm truncate">
                                    {constants.ProfileDropDown.profileEmail}
                                </p>
                                <button className="rounded-full bg-orange-600 px-2 text-white text-sm mt-1">
                                    {constants.ProfileDropDown.profileRole}
                                </button>
                            </div>

                            <div className="border-t border-gray-300 mt-3"></div>
                            <h3 className="font-medium ml-2 mt-2 text-sm">{constants.ProfileDropDown.profilesub}</h3>
                            <div className="cursor-pointer">
                                <div
                                    className="flex ml-2 mt-2 gap-2 items-center hover:bg-gray-200 rounded-md p-1 data-[state=checked]:bg-blue-100 active:bg-blue-200 focus:bg-blue-500"
                                    onClick={() => setDropDownOpen(!dropDownOpen)}
                                >
                                    <User className="w-4 h-4 flex-shrink-0" />
                                    <span className="truncate">{constants.ProfileDropDown.dropContent1}</span>
                                </div>
                                <div
                                    className="flex ml-2 mt-2 gap-2 items-center hover:bg-gray-200 rounded-md p-1 data-[state=checked]:bg-blue-100 active:bg-blue-200 focus:bg-blue-500"
                                    onClick={() => setDropDownOpen(!dropDownOpen)}
                                >
                                    <UserCheck className="w-4 h-4 flex-shrink-0" />
                                    <span className="truncate">{constants.ProfileDropDown.dropContent2}</span>
                                </div>
                                <div
                                    className="flex ml-2 mt-2 gap-2 items-center hover:bg-gray-200 rounded-md p-1 data-[state=checked]:bg-blue-100 active:bg-blue-200 focus:bg-blue-500"
                                    onClick={() => setDropDownOpen(!dropDownOpen)}
                                >
                                    <Coins className="w-4 h-4 flex-shrink-0" />
                                    <span className="truncate">{constants.ProfileDropDown.dropContent3}</span>
                                </div>
                                <div
                                    className="flex ml-2 mt-2 mb-2 gap-2 items-center hover:bg-gray-200 rounded-md p-1 data-[state=checked]:bg-blue-100 active:bg-blue-200 focus:bg-blue-500"
                                    onClick={() => setDropDownOpen(!dropDownOpen)}
                                >
                                    <Wrench className="w-4 h-4 flex-shrink-0" />
                                    <span className="truncate">{constants.ProfileDropDown.dropContent4}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </nav>
        </div>
    );
}

export default Header;
