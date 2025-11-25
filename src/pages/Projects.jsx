import React, { useContext, useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import constants from "../Constants/constants";
import Dropdown from "../components/Dropdown";
import Cards from "../components/Cards";
import TableView from "../components/TableView";
import Header from "../components/Header";
import { LayoutGrid } from "lucide-react";
import { Table, Search, Plus } from "lucide-react";
import AddProject from "../components/AddProject";
import { updatedContext } from "../ContextAPI";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "@radix-ui/react-dropdown-menu";
import { Button } from "@radix-ui/themes";
import { toViewAsCard, toViewAsTable } from "../Functions/allfunctions";
import { useTranslation } from "react-i18next";
import { collection, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

function Projects() {
    const { t, i18n } = useTranslation();

    const [searchDoc, setSearchDoc] = useState("");
    const { updatedProjectResponse } = useContext(updatedContext);
    const [cardView, setCardView] = useState(true);
    

    const [displayProject, setDisplayProject] = useState([]);

    const [isShowSidebar, setisShowSidebar] = useState(true);
    const [deletedProjectResponse, setdeletedProjectResponse] = useState("");
    const [addedProjectResponse, setAddedProjectResponse] = useState({});
    useEffect(() => {
        getProjectDetails();
    }, [addedProjectResponse, deletedProjectResponse, updatedProjectResponse]);

    useEffect(() => {
        searchDocument();
    }, [searchDoc]);

    const getProjectDetails = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "projectDetails"));
            const allProjects = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
            setDisplayProject(allProjects);
        } catch (error) {
            console.log(error);
        }
    };
    const toViewAsCard = () => {
        setCardView(true);
    };

    const toViewAsTable = () => {
        setCardView(false);
    };

    const searchDocument = async () => {
        const usersRef = collection(db, "projectDetails");
        const snapshot = await getDocs(usersRef);

        const searchTerm = searchDoc.toLowerCase();

        const results = snapshot.docs
            .map((doc) => ({ id: doc.id, ...doc.data() }))
            .filter((doc) => doc.projName.toLowerCase().startsWith(searchTerm));
        setDisplayProject(results);
        console.log("Search Results:", results);
        return results;
    };

    return (
        <div>
            <div
                className={`grid font-inter min-h-screen ${
                    isShowSidebar ? "lg:grid-cols-[1fr_7fr]" : "lg:grid-cols-1"
                }`}
            >
                {/* Sidebar */}
                <div className={`${isShowSidebar ? "block" : "hidden"}`}>
                    <Sidebar />
                </div>

                {/* Main Content */}
                <div className="bg-light flex flex-col">
                    {/* Header */}
                    <Header isShowSidebar={isShowSidebar} setisShowSidebar={setisShowSidebar} />

                    {/* Toolbar */}
                    <div className="flex flex-wrap items-center justify-between border-b-2 border-gray-300 bg-gray-50 px-5 mt-2 py-3">
                        {/* View Toggle */}
                        <div className="flex gap-">
                            <button
                                className={`${
                                    cardView
                                        ? "w-20 shadow rounded px-2 py-1 cursor-pointer bg-white"
                                        : "w-20 rounded px-2 py-1 cursor-pointer bg-gray-100 text-gray-500"
                                }`}
                                onClick={() => toViewAsCard()}
                            >
                                <div className="flex justify-center items-center">
                                    <LayoutGrid className="w-3.5 h-3.5" />
                                    <span className="ml-1 text-sm font-medium">{t("projects.Cards")}</span>
                                </div>
                            </button>

                            <button
                                className={`${
                                    !cardView
                                        ? "w-20 shadow rounded px-2 py-1 cursor-pointer bg-white"
                                        : "w-20 rounded px-2 py-1 cursor-pointer bg-gray-100 text-gray-500"
                                }`}
                                onClick={() => toViewAsTable()}
                            >
                                <div className="flex justify-center items-center">
                                    <Table className="w-3.5 h-3.5" />
                                    <span className="ml-1 text-sm font-medium">{t("projects.Table")}</span>
                                </div>
                            </button>
                        </div>

                        {/* Search + Actions */}
                        <div className="flex items-center gap-3 mt-3 md:mt-0">
                            <div className="relative text-gray-600">
                                <Search className="w-4 h-4 absolute top-2 left-2.5" />
                                <input
                                    type="text"
                                    className="w-44 sm:w-60 border rounded-lg border-gray-300 focus:ring-2 focus:ring-red-200 outline-none py-1 pl-8 text-sm"
                                    placeholder={t("projects.searchPlaceholder")}
                                    onChange={(e) => setSearchDoc(e.target.value)}
                                />
                            </div>

                            <Dropdown />

                            <button className="flex items-center rounded-lg shadow bg-orange-600 text-white px-3 h-8">
                                <AddProject setAddedProjectResponse={setAddedProjectResponse} />
                            </button>
                        </div>
                    </div>

                    {/* Cards View or Table View*/}
                    {cardView ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-10">
                            {displayProject.length > 0 &&
                                displayProject.map((proj) => (
                                    <Cards
                                        key={proj.id}
                                        proj={proj}
                                        setdeletedProjectResponse={setdeletedProjectResponse}
                                    />
                                ))}
                        </div>
                    ) : (
                        <div className="px-5 mt-6">
                            <TableView displayProject={displayProject} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Projects;
