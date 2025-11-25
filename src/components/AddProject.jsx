import React, { useState } from "react";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@radix-ui/themes";
import constants from "../Constants/constants";
import { Plus } from "lucide-react";
import { db } from "../firebase";
import { addDoc, collection, getDoc } from "firebase/firestore";
import { addProject } from "../Functions/allfunctions";
import { useTranslation } from "react-i18next";


function AddProject({ setAddedProjectResponse }) {
    const {t}=useTranslation()
    const [projectDetails, setProjectDetails] = useState({
        projName: "",
        clientName: "",
        OwnerName: "",
        Type: "",
        status: "",
        progress: "",
        timeline: "",
        profitability: "",
        NPSValue: "",
    });
    const [open, setOpen] = useState(false);
    
    // console.log(collectionRef);

    

    return (
        <div>
            <Dialog open={open} onOpenChange={setOpen}>
                <form>
                    <DialogTrigger className="flex items-center cursor-pointer">
                        <Plus className="w-4 h-4" />
                        <span className="ml-4 font-medium text-[85%]">{t('projects.New_Project')}</span>
                    </DialogTrigger>

                    <DialogContent className="w-100  max-w-lg sm:max-w-2xl lg:w-200 bg-white border border-gray-300 max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle className="font-black text-2xl sm:text-3xl">
                                {constants.projectaddModal.ADD_NEW_PROJECT}
                            </DialogTitle>
                        </DialogHeader>

                        {/* Responsive grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name-1">{constants.projectaddModal.Project_Name}</Label>
                                <Input
                                    id="name-1"
                                    onChange={(e) => setProjectDetails({ ...projectDetails, projName: e.target.value })}
                                    placeholder="Project Name"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="Clientname">{constants.projectaddModal.CleintName}</Label>
                                <Input
                                    id="Clientname"
                                    onChange={(e) =>
                                        setProjectDetails({ ...projectDetails, clientName: e.target.value })
                                    }
                                    placeholder="Client"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="OwnerName">{constants.projectaddModal.OwnerName}</Label>
                                <Input
                                    id="OwnerName"
                                    onChange={(e) =>
                                        setProjectDetails({ ...projectDetails, OwnerName: e.target.value })
                                    }
                                    placeholder="Owner"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="Type">{constants.projectaddModal.Type}</Label>
                                <Input
                                    id="Type"
                                    onChange={(e) => setProjectDetails({ ...projectDetails, Type: e.target.value })}
                                    placeholder="SEO"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="Status">{constants.projectaddModal.Status}</Label>
                                <Input
                                    id="Status"
                                    onChange={(e) => setProjectDetails({ ...projectDetails, status: e.target.value })}
                                    placeholder="active"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="Progress">{constants.projectaddModal.Progress}</Label>
                                <Input
                                    id="Progress"
                                    onChange={(e) => setProjectDetails({ ...projectDetails, progress: e.target.value })}
                                    placeholder="0%"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="TimeLine">{constants.projectaddModal.TimeLine}</Label>
                                <Input
                                    type="date"
                                    id="TimeLine"
                                    onChange={(e) => setProjectDetails({ ...projectDetails, timeline: e.target.value })}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="Profitability">{constants.projectaddModal.Profitability}</Label>
                                <Input
                                    id="Profitability"
                                    onChange={(e) =>
                                        setProjectDetails({ ...projectDetails, profitability: e.target.value })
                                    }
                                    placeholder="0%"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="NPS">{constants.projectaddModal.NPS_Value}</Label>
                                <Input
                                    id="NPS"
                                    onChange={(e) => setProjectDetails({ ...projectDetails, NPSValue: e.target.value })}
                                    placeholder="0"
                                    max={10}
                                />
                            </div>
                        </div>

                        {/* Buttons responsive */}
                        <DialogFooter className="flex flex-col sm:flex-row gap-3 mt-6">
                            <DialogClose>
                                <button
                                    type="button"
                                    className="rounded-md px-5 py-2 text-white font-bold bg-red-600 w-full sm:w-auto"
                                >
                                    {constants.projectaddModal.Cancel}
                                </button>
                            </DialogClose>
                            <button
                                onClick={() => addProject(projectDetails,setAddedProjectResponse,setProjectDetails,setOpen)}
                                type="button"
                                className="rounded-md px-5 py-2 text-white font-bold bg-green-700 w-full sm:w-auto"
                            >
                                {constants.projectaddModal.ADD}
                            </button>
                        </DialogFooter>
                    </DialogContent>
                </form>
            </Dialog>
        </div>
    );
}

export default AddProject;
