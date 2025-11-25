import React from "react";
import constants from "../Constants/constants";
import { BadgePercent, Calendar, Eye, Star } from "lucide-react";

function TableView({ displayProject }) {
    return (
        <div>
            <div className="border rounded-md border-gray-200">
                <table className=" min-w-full   border-gray-300 text-left text-sm">
                    <thead className="bg-gray-100 text-[120%]">
                        <tr className="">
                            <th className="px-5 py-5 border-b-0  ">{constants.table.Project}</th>
                            <th className="px-5 py-5 border-b-0">{constants.table.Client}</th>
                            <th className="px-5 py-5 border-b-0">{constants.table.Owner}</th>
                            <th className="px-5 py-5 border-b-0">{constants.table.Type}</th>
                            <th className="px-5 py-5 border-b-0">{constants.table.Status}</th>
                            <th className="px-5 py-5 border-b-0">{constants.table.Progress}</th>
                            <th className="px-5 py-5 border-b-0 flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5 " />
                                <span className="">{constants.table.Timeline}</span>
                            </th>
                            <th className="px-5 py-5 border-b-0">
                                <div className="flex items-center gap-1">
                                    <BadgePercent className="w-3.5 h-3.5" />
                                    {constants.table.Profitability}
                                </div>
                            </th>
                            <th className="px-5 py-5 border-b-0">
                                <div className="flex items-center gap-1">
                                    <Star className="w-3.5 h-3.5" />
                                    {constants.table.NPS}
                                </div>
                            </th>
                            <th className="px-5 py-5 border-b-0">{constants.table.Actions}</th>
                        </tr>
                    </thead>

                    <tbody>
                        {displayProject?.length > 0 &&
                            displayProject.map((proj, idx) => (
                                <tr key={idx} className="border-b border-gray-400">
                                    <td className="border border-0 border-gray-400 px-5 py-4">{proj.projName}</td>
                                    <td className="border border-0 px-5 py-2">{proj.clientName}</td>
                                    <td className="border border-0 px-5 py-2">{proj.OwnerName}</td>
                                    <td className="border border-0 px-5 py-2">
                                        <button className="rounded-full text-xs px-3 py-1 border border-gray-300">
                                            {proj.Type}
                                        </button>
                                    </td>
                                    <td className="border border-0 px-5 py-2">
                                        <button
                                            className={`rounded-full px-3 py-1 text-xs ${
                                                proj.status === "active" && "text-blue-700 bg-blue-200"
                                            } ${proj.status === "at risk" && "text-orange-500 bg-orange-200"} 
                                            ${proj.status === "completed" && "text-green-800 bg-green-200"} 
                                            ${proj.status === "on hold" && "bg-blue-100 text-blue-900"}`}
                                        >
                                            {proj.status}
                                        </button>
                                    </td>
                                    <td className="border border-0 px-5 py-2">
                                        <div className="relative w-full h-1.5 bg-red-100 rounded-full">
                                            <div
                                                className="absolute top-0 left-0 h-1.5 bg-red-500 rounded-full"
                                                style={{ width: proj.progress }}
                                            ></div>
                                        </div>
                                        <span className="text-xs">{proj.progress}</span>
                                    </td>
                                    <td className="border border-0 px-5 py-2">{proj.timeline}</td>
                                    <td className="border border-0 px-5 py-2">{proj.profitability}</td>
                                    <td className="border border-0 px-5 py-2">{proj.NPSValue}</td>
                                    <td className="border border-0 px-5 py-2 flex items-center gap-1 text-blue-600 cursor-pointer">
                                        <Eye className="w-3.5 h-3.5" />
                                        {constants.table.tableValues.view}
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TableView;
