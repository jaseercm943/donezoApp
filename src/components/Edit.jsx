import React, { useContext, useState } from "react";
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
import { NotebookPen, Plus } from "lucide-react";
import constants from "../Constants/constants";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updatedContext } from "../ContextAPI";
import { updateProject } from "../Functions/allfunctions";

function Edit({ open, setOpen, project }) {
    const { setUpdatedProjectResponse } = useContext(updatedContext);
    const [projectDetails, setProjectDetails] = useState({
        projName: project.projName,
        clientName: project.clientName,
        OwnerName: project.OwnerName,
        Type: project.Type,
        status: project.status,
        progress: project.progress,
        timeline: project.timeline,
        profitability: project.profitability,
        NPSValue: project.NPSValue,
    });

    return (
        <div>
            <Dialog open={open} onOpenChange={setOpen}>
                <form>
                    <DialogTrigger className="flex items-center cursor-pointer">
                        <NotebookPen className="w-5 h-5 text-green-800" />
                    </DialogTrigger>

                    <DialogContent className="w-200 max-w-lg sm:max-w-2xl bg-white border border-gray-300 max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle className="font-black text-2xl sm:text-3xl">
                                {constants.projectEditModal.EDIT_PROJECT}
                            </DialogTitle>
                        </DialogHeader>

                        {/* Responsive form grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name-1">{constants.projectaddModal.Project_Name}</Label>
                                <Input
                                    id="name-1"
                                    defaultValue={project.projName}
                                    onChange={(e) => setProjectDetails({ ...projectDetails, projName: e.target.value })}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="Clientname">{constants.projectaddModal.CleintName}</Label>
                                <Input
                                    id="Clientname"
                                    defaultValue={project.clientName}
                                    onChange={(e) =>
                                        setProjectDetails({ ...projectDetails, clientName: e.target.value })
                                    }
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="OwnerName">{constants.projectaddModal.OwnerName}</Label>
                                <Input
                                    id="OwnerName"
                                    defaultValue={project.OwnerName}
                                    onChange={(e) =>
                                        setProjectDetails({ ...projectDetails, OwnerName: e.target.value })
                                    }
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="Type">{constants.projectaddModal.Type}</Label>
                                <Input
                                    id="Type"
                                    defaultValue={project.Type}
                                    onChange={(e) => setProjectDetails({ ...projectDetails, Type: e.target.value })}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="Status">{constants.projectaddModal.Status}</Label>
                                <Input
                                    id="Status"
                                    defaultValue={project.status}
                                    onChange={(e) => setProjectDetails({ ...projectDetails, status: e.target.value })}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="Progress">{constants.projectaddModal.Progress}</Label>
                                <Input
                                    id="Progress"
                                    defaultValue={project.progress}
                                    onChange={(e) => setProjectDetails({ ...projectDetails, progress: e.target.value })}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="TimeLine">{constants.projectaddModal.TimeLine}</Label>
                                <Input
                                    type="date"
                                    id="TimeLine"
                                    defaultValue={project.timeline}
                                    onChange={(e) => setProjectDetails({ ...projectDetails, timeline: e.target.value })}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="Profitability">{constants.projectaddModal.Profitability}</Label>
                                <Input
                                    id="Profitability"
                                    defaultValue={project.profitability}
                                    onChange={(e) =>
                                        setProjectDetails({ ...projectDetails, profitability: e.target.value })
                                    }
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="NPS">{constants.projectaddModal.NPS_Value}</Label>
                                <Input
                                    id="NPS"
                                    defaultValue={project.NPSValue}
                                    onChange={(e) => setProjectDetails({ ...projectDetails, NPSValue: e.target.value })}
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
                                onClick={() =>
                                    updateProject(projectDetails, project.id, setUpdatedProjectResponse, setOpen)
                                }
                                type="button"
                                className="rounded-md px-5 py-2 text-white font-bold bg-green-700 w-full sm:w-auto"
                            >
                                {constants.projectEditModal.Update}
                            </button>
                        </DialogFooter>
                    </DialogContent>
                </form>
            </Dialog>
        </div>
    );
}

export default Edit;
