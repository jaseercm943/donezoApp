import React, { useContext, useEffect, useState } from "react";
import constants from "../Constants/constants";
import { Filter, ChevronDown } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { updatedContext } from "../ContextAPI";
import { SelectIcon } from "@radix-ui/react-select";
import { getUsers } from "../Functions/allfunctions";
import { useTranslation } from "react-i18next";

function Dropdown() {
   const {t}=useTranslation()
    const{updatedProjectResponse}=useContext(updatedContext)
    const [allUsers, setAllUsers] = useState([]);
    const [allTypes, setAllTypes] = useState([]);
    console.log(allUsers);

    useEffect(() => {
        getUsers(setAllUsers,setAllTypes);
    }, [updatedProjectResponse]);

    
    return (
        <>
        <div className="ml-3 flex flex-wrap gap-2">
  {/* Filters */}
  <Select>
    <SelectTrigger className="min-w-[120px] text-gray-800 text-[85%] border bg-white border-gray-300 cursor-pointer">
      <Filter className="w-3.5 h-3.5" />
      <SelectValue placeholder={t('projects.Filters')} />
    </SelectTrigger>
    <SelectContent className='bg-white'>
      <SelectGroup>
        <SelectItem
          className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white"
          value="filter"
        >
          {t('projects.Filters')}
        </SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>

  {/* Statuses */}
  <Select>
    <SelectTrigger className="min-w-[130px] text-gray-800 text-[85%] border bg-white border-gray-300 cursor-pointer">
      <SelectValue placeholder={t('projects.All_Statuses')} />
    </SelectTrigger>
    <SelectContent className='bg-white border-none'>
      <SelectGroup>
        <SelectItem value="all statuses" className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white">{t('projects.All_Statuses')}</SelectItem>
        <SelectItem value="on hold" className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white">{t('allStatuses.On_hold')}</SelectItem>
        <SelectItem value="com" className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white">{t('allStatuses.Completed')}</SelectItem>
        <SelectItem value="pend" className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white">{t('allStatuses.pending')}</SelectItem>
        <SelectItem value="risk" className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white">{t('allStatuses.Risk')}</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>

  {/* Clients */}
  <Select>
    <SelectTrigger className="min-w-[130px] text-gray-800 text-[85%] border bg-white border-gray-300 cursor-pointer">
      <SelectValue placeholder={t('projects.All_Clients')} />
    </SelectTrigger>
    <SelectContent className='bg-white border-none'>
      <SelectGroup>
        <SelectItem value="all clients" className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white">{t('projects.All_Clients')}</SelectItem >
        {allUsers?.map((client) => (
          <SelectItem key={client} value={client} className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white">
            {client}
          </SelectItem>
        ))}
      </SelectGroup>
    </SelectContent>
  </Select>

  {/* Products */}
  <Select>
    <SelectTrigger  className="min-w-[130px] text-gray-800 text-[85%] border bg-white border-gray-300 cursor-pointer">
      <SelectValue placeholder={t('projects.All Products')} />
      <SelectIcon hidden/>
    </SelectTrigger>
    <SelectContent className='bg-white border-none'>
      <SelectGroup>
        <SelectItem value="all products" className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white">{t('projects.All Products')}</SelectItem>
        {allTypes?.map((type) => (
          <SelectItem key={type} value={type} className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white">
            {type}
          </SelectItem>
        ))}
      </SelectGroup>
    </SelectContent>
  </Select>

  {/* Sort by */}
  <Select>
    <SelectTrigger className="min-w-[130px] text-gray-800 text-[85%] border bg-white border-gray-300 cursor-pointer">
      <SelectValue placeholder={t('projects.Most_Recent')} />
    </SelectTrigger>
    <SelectContent className='bg-white border-none'>
      <SelectGroup>
        <SelectItem value="most recent" className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white">{constants.projects.Most_Recent}</SelectItem>
        <SelectItem value="apple" className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white">Apple</SelectItem>
        <SelectItem value="banana" className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white">Banana</SelectItem>
        <SelectItem value="blueberry" className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white">Blueberry</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>

        </>
    );
}

export default Dropdown;
