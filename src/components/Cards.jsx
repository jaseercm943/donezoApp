import React, { useEffect, useState } from "react";
import constants from "../Constants/constants";
import { Link } from "react-router-dom";
import { BadgePercent, Star, Calendar, Trash2, Dot } from "lucide-react";
import Edit from "./Edit";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { removeProject } from "../Functions/allfunctions";
import { useTranslation } from "react-i18next";


function Cards({ proj, setdeletedProjectResponse }) {
    const {t}=useTranslation()
    const [open, setOpen] = useState(false);

    return (
        <>
            <div className="">
                <Card className="w-full h-75 rounded-md max-w-sm border border-gray-200 shadow-none" >
                    <CardHeader className="pl-4 pr-4">
                        <CardTitle className="flex items-center justify-between">
                            {proj.projName}{" "}
                            <span>
                                {" "}
                                <Badge
                                    variant="secondary"
                                    className={`rounded-full pr-2 text-[85%] pl-2 ${
                                        proj.status == "active" && "text-blue-700  bg-blue-200"
                                    } 
                            ${proj.status == "at risk" && "text-orange-600  bg-orange-100"} ${
                                        proj.status == "completed" && "text-green-800  bg-green-200"
                                    }
                            ${proj.status == "on hold" && "bg-blue-100 text-blue-900"}`}
                                >
                                    {proj.status}
                                </Badge>
                            </span>
                        </CardTitle>
                        <CardDescription className="flex items-center">
                            {proj.clientName}
                            <Dot className="w-4 h-4 text-gray-400" />
                            {proj.OwnerName}
                        </CardDescription>
                        <Badge variant="" className="border rounded-full border-gray-300 mt-2">
                            {proj.Type}
                        </Badge>
                        <div className="flex items-center mt-1.5">
                            <Calendar className="w-3.5 h-3.5 text-gray-500" />
                            <span className="text-xs text-gray-500 ml-2">{proj.timeline}</span>
                        </div>
                    </CardHeader>
                    <CardContent className="pl-4 pr-4">
                        <div className="flex justify-between text-gray-500 text-[85%]" style={{ marginTop: "-12px" }}>
                            <span>{t('Cards.Progress')}</span>
                            <span>{proj.progress}</span>
                        </div>
                        <div className="relative">
                            <div
                                className={`absolute bg-orange-600  h-1.5 ${
                                    proj.progress == "100%" ? "rounded-full" : "rounded-s"
                                }  z-1`}
                                style={{ width: proj.progress }}
                            ></div>
                            <div className="absolute bg-red-100 w-[100%] h-1.5 rounded-full "></div>
                        </div>

                        <div className="flex mb-5 justify-between mt-4 text-gray-500">
                            <div className="">
                                <div className="flex items-center text-[80%] ">
                                    <BadgePercent className="w-3.5 h-3.5 mr-1" />
                                    <span>{constants.table.Profitability}</span>
                                </div>
                                <p className="text-green-600 font-bold text-[100%]">{proj.profitability}</p>
                            </div>
                            <div className="mr-25 ml-">
                                <div className="flex justify-center items-center text-[80%]">
                                    <Star className="w-3.5 h-3.5 mr-1" />
                                    <span>{constants.table.NPS}</span>
                                </div>
                                <p className="text-green-500 font-bold">{proj.NPSValue}</p>
                            </div>
                        </div>
                    </CardContent>
                    <div className=" border-b-1 mb- border-gray-300 w-full -mt-8.5"></div>
                    <CardFooter className="flex justify-between items-center -mt-2" >
                        
                            <h5 className="text-[80%]">{constants.table.tableValues.JR_AL_CR}</h5>
                            {/* <button className="border border-green-600 rounded-full p-1 cursor-pointer"> */}
                            <Edit open={open} setOpen={setOpen} project={proj} />
                            {/* </button> */}

                            <Trash2
                                className="w-5 h-5 text-red-800"
                                onClick={() => removeProject(proj.id, setdeletedProjectResponse)}
                            />
                            <Link className="text-red-500 text-[80%]">{constants.table.View_details}</Link>
                        
                    </CardFooter>
                </Card>
            </div>
        </>
    );
}

export default Cards;
