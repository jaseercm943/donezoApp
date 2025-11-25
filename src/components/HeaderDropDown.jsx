import React, { useState } from "react";
import constants from "../Constants/constants";
import A from "/src/assets/27c84320-657a-4b2d-9352-4a9ed7100b0e.png";
import MAOS from "../assets/maosDropDown.png";
import { Check, ChevronDown, Settings, Wrench } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import building from "../assets/building-2.png";
import { useTranslation } from "react-i18next";



function HeaderDropDown() {
    const {t}=useTranslation()
    const options = [
    { value: "Agencia", label: t('header.Performance Agency'), img: A, sub: "Plan Pro" },
    { value: "Digital", label: t("header.Digital Marketing Hub"), img: MAOS, sub: "Plan Enterprises" },
    { value: "Creative", label: t("header.Creative Agency Co."), img: building, sub: "Plan Starter" },
    ];
    const [selected, setSelected] = useState(options[0]);
    const [open,setOpen]=useState(false)


    const selectedOption = options.find((o) => o.value === selected);
    return (
        <>
            <Select value={selected} open={open} onOpenChange={setOpen} onValueChange={setSelected} className="">
                <SelectTrigger className="w-[190px]  border-gray-300 pl-3 py-5 ml-3">
                    <SelectValue className="">
                        {selectedOption ? (
                            <div className="flex items-center gap-2">
                                <img
                                    src={selectedOption.img}
                                    alt={selectedOption.label}
                                    width={0}
                                    height={0}
                                    className="rounded-full h-6 w-5"
                                />
                                <span className="text-[100%] truncate font-medium">{selectedOption.label}</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <img
                                    src={options[0].img}
                                    alt={options[0].label}
                                    width={0}
                                    height={0}
                                    className="rounded-full h-6 w-5"
                                />
                                <span className="text-[100%] truncate font-medium">{options[0].label}</span>
                            </div>
                        )}
                    </SelectValue>
                </SelectTrigger>

                <SelectContent className="bg-white border-gray-200 border w-66 font-sans">
                    {options.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value} className="">
                            <div className="flex items-center gap-3 ">
                                <img
                                    src={opt.img}
                                    alt={opt.label}
                                    width={0}
                                    height={0}
                                    className="rounded-full h-6 w-5 "
                                />
                                <span className="text-[120%] font-medium">
                                    {opt.label}
                                    <div>
                                        <span className="text-[82%] font-normal text-gray-500">{opt.sub}</span>
                                    </div>
                                </span>
                            </div>
                            {selectedOption==opt&&<button className="rounded-full border border-gray-300 pl-2.5 pr-2.5 ">Actual</button>}
                        </SelectItem>
                    ))}
                    <div className="border-t-gray-100 border-b-0 border-s-0 border-e-0 border "></div>
                    <button className="cursor-pointer flex items-center mt-2 mb-3" onClick={()=>setOpen(!open)}>
                        <Settings className="w-4 h-4 mr-3 " />
                        <h4 className=" text-[98%] ">{t('header.Agency Configuration')}</h4>
                    </button>
                </SelectContent>
                
            </Select>
        </>
    );
}

export default HeaderDropDown;
