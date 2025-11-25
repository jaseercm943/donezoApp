# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

-   [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
-   [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

<svg
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        data-slot="icon"
                        aria-hidden="true"
                        class="-mr-1 size-5 text-gray-400"
                    >
<path
                            d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                            clip-rule="evenodd"
                            fill-rule="evenodd"
                        />
</svg>


{allUsers&&
                        allUsers.map(clients=>
                         <SelectItem
                            className="cursor-pointer hover:bg-blue-900 hover:text-white focus:bg-blue-900 focus:text-white"
                            value={clients}
                        >
                            {clients}
                        </SelectItem>
                        )
                        }



                         <button className="cursor-pointer w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 text-sm font-medium">
                                NE
                            </button>






          NE part of header:
          ------------------
          {/* Profile Menu */}
                    {/* <Select>
                        <SelectTrigger  className=" pr- w-[30px] border-0 mr-2  cursor-pointer w-8 h-8 pr-2 pl-6 pt-3 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 text-md font-medium" >
                            <SelectValue placeholder="NE" className="" />

                           
                                {constants.ProfileDropDown.profileSymbol}
                          
                            
                        </SelectTrigger>
                        <SelectContent className="bg-white w-60 leading-[200%] text-sm border-none">
                            <div className="pl-3 pt-2">
                                <h4 className="font-black">{constants.ProfileDropDown.profileName}</h4>
                                <p className="text-gray-500 text-sm">{constants.ProfileDropDown.profileEmail}</p>
                                <button className="rounded-full bg-orange-600 pl-2 text-white text-sm pr-2">
                                    {constants.ProfileDropDown.profileRole}
                                </button>
                            </div>
                            <div
                                className=" border border-b-0 border-s-0 border-e-0 border-gray-300 mt-3 w-54 "
                                style={{ marginLeft: "-10px" }}
                            ></div>
                            <h4 className="font-medium ml-2 mt-2 text-sm ">{constants.ProfileDropDown.profilesub}</h4>
                            <SelectItem value="Superadmin" className="hover:bg-gray-100 active:bg-red-200 mb-2 text-[120%]">
                                <User className="" />
                                {constants.ProfileDropDown.dropContent1}
                            </SelectItem>
                            <SelectItem value=" Manager" className="hover:bg-gray-100 active:bg-red-200 mb-2 text-[120%]">
                                <UserCheck />
                                {constants.ProfileDropDown.dropContent2}
                            </SelectItem>
                            <SelectItem value="Finanzes" className="hover:bg-gray-100 active:bg-red-200 mb-2 text-[120%]">
                                <Coins />
                               {constants.ProfileDropDown.dropContent3}
                            </SelectItem>
                            <SelectItem value=" Especilista" className="hover:bg-gray-100 active:bg-red-200 mb-2 text-[120%]">
                                <Wrench />
                               {constants.ProfileDropDown.dropContent4}
                            </SelectItem>
                        </SelectContent>
                    </Select> */}
                  

              globe dropdown
              --------------
                  {/* <Select>
                        <SelectTrigger className="w-[70px] border border-gray-300">
                            <SelectValue placeholder="" />
                            <Globe className="w-4 h-4" />
                            <SelectIcon className="hidden" />
                        </SelectTrigger>
                        <SelectContent className="bg-white">
                            <SelectGroup>
                                 <SelectLabel>Fruits</SelectLabel> 
                                <SelectItem
                                    value="en"
                                    className="hover:bg-blue-800 hover:text-white focus:bg-red-200 focus:text-red-500"
                                >
                                    {constants.Languages.English}
                                </SelectItem>
                                <SelectItem
                                    value="es"
                                    className="hover:bg-blue-800 hover:text-white focus:bg-red-200 focus:text-red-500"
                                >
                                    {constants.Languages.Espanyol}
                                </SelectItem>
                            </SelectGroup>
                        </SelectContent>
                    </Select>  */}

                    OR

                    <div ref={globedropdownRef}>
                        <button
                            className="cursor-pointer rounded-md w-9 h-9 border border-gray-300 text-[95%] text-gray-800 font-medium flex items-center justify-center"
                            onClick={() => setGlobeDropDown(!globeDropDown)}
                        >
                            <Globe className="w-4 h-4" />
                        </button>
                        {globeDropDown && (
                            <div className="absolute right-59 top-12 mt-2 bg-white border border-gray-300 rounded-md shadow-md p-2 text-sm z-100 w-24">
                                <p className="cursor-pointer hover:bg-gray-100 p-1 rounded" onClick={() => setGlobeDropDown(!globeDropDown)}>
                                    {constants.Languages.English}
                                </p>
                                <p className="cursor-pointer hover:bg-gray-100 p-1 rounded" onClick={() => setGlobeDropDown(!globeDropDown)}>
                                    {constants.Languages.Espanyol}
                                </p>
                            </div>
                        )}
                    </div>





                    headerDropdown
                    --------------
                   <Select className="">
                <SelectTrigger className="w-[200px] pt-5 pb-5 border-gray-300 ml-3 rounded-lg ">
                    <SelectValue placeholder="" className=""/>
                </SelectTrigger>
                <SelectContent className="bg-white w-75 border-gray-200 ">
                    <SelectItem value="Agencia Perfor..." className="[&_[data-slot=indicator]]:hidden ">
                        <SelectItemIndicator hidden/>
                        <img src={A} width={"20px"} alt="" />
                        <span className="font-medium text-[120%] ml-1">
                            Agencia Performaze
                            <div>
                                <span className="text-[80%] ml-1 text-gray-500">Plan Pro</span>
                            </div>
                        </span>
                        <span className="border border-gray-200 rounded-full pl-2 pr-2">Actual</span>
                    </SelectItem>
                    <SelectItem value="Digital Marketi...">
                        <img src={MAOS} className="rounded h-6 w-6" alt="" />
                        <span className="font-medium text-[120%]">
                            Digital Marketing Hub
                            <div>
                                <span className="text-[85%] text-gray-500">Plan Enterprise</span>
                            </div>
                        </span>
                    </SelectItem>
                    <SelectItem value="Creative Agenc...">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="lucide lucide-building2 h-6 w-6"
                        >
                            <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path>
                            <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
                            <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
                            <path d="M10 6h4"></path>
                            <path d="M10 10h4"></path>
                            <path d="M10 14h4"></path>
                            <path d="M10 18h4"></path>
                        </svg>
                        <h6 className="font-medium text-[120%] ml-2">
                            Creative Agency Co.
                            <div>
                                <span className="text-[85%] text-gray-500">Plan Starter</span>
                            </div>
                        </h6>
                    </SelectItem>
                   
                   
                    
                </SelectContent>
                
            </Select>
        





            <button >
                <ChevronDown className="w-4 h-4" />
            </button> 

             <div className="border rounded-md border-gray-200 shadow  ">
                <h4 className="text-[80%] text-gray-500 ml-3 mt-3">Cambiar Agencia</h4>
                <div className="m-5">
                    
                    <div className="flex items-center ">
                        <img src={A} className="w-5 mr-3 " alt="" />
                        <div className="leading-[130%]">
                            <div className="flex items-center justify-center">
                                <h4 className="font-medium text-[98%] ">Agencia Performanze </h4>

                                <button className="border rounded-full text-[80%] pl-2.5 pr-2.5 font-medium  font-medium border-gray-300">
                                    Actual
                                </button>
                            </div>

                            <span className="font-normal text-[80%] text-gray-500">Plan Pro</span>
                        </div>
                    </div>
                    <div className="flex items-center mt-2">
                        <img src={MAOS} className="w-5 h-5 mr-3" alt="" />
                        <div className="leading-[130%]">
                            <h4 className="font-medium text-[98%]">Digital Marketing Hub</h4>
                            <span className="font-normal text-[80%] text-gray-500">Plan Enterprises</span>
                        </div>
                    </div>
                    <div className="flex items-center mt-2">
                        <Building2 className="w-5 h-5 mr-3" />
                        <div className="leading-[130%]">
                            <h4 className="font-medium text-[98%]">Creative Agency Co.</h4>
                            <span className="font-normal text-[80%] text-gray-500">Plan Starter</span>
                        </div>
                    </div>
                </div>

                <div className="border-t-gray-100 border-b-0 border-s-0 border-e-0 border "></div>
                
                
                <div className="flex items-center mt-2 mb-3">
                        <Settings className="w-4 h-4 mr-3 ml-3"/>
                        <h4 className=" text-[98%] ">Configuration de agencia</h4>
                </div>
            </div>



             // const getProjectDetails = async () => {
    //     try {
    //         const querySnapshot = await getDocs(collection(db, "projectDetails"));
    //         const allProjects = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    //         setDisplayProject(allProjects);
    //     } catch (error) {
    //         console.log(error);
    //     }
    // };



    CARD
    ----
    <div className="   w-90 h-77 border rounded-lg  border-gray-200  cursor-pointer ">
                    <div className="flex justify-between mb- p-4">
                        <div>
                            <h3 className="text-[100%] font-medium text-gray-800">{proj.projName}</h3>
                            <div className="flex items-center text-[95%]">
                                <span className="text-gray-500 font-medium  mr-1">{proj.clientName}</span>
                                <img
                                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Location_dot_grey.svg/2048px-Location_dot_grey.svg.png"
                                    alt=""
                                    width={"2px"}
                                    className="mr-1"
                                />
                                <span className="text-gray-500 font-medium ">{proj.OwnerName}</span>
                            </div>
                        </div>
                        <div className="">
                            <div
                                className={`rounded-full pr-2 text-[85%] pl-2 ${
                                    proj.status == "active" && "text-blue-700  bg-blue-200"
                                } 
                            ${proj.status == "at risk" && "text-orange-600  bg-orange-100"} ${
                                    proj.status == "completed" && "text-green-800  bg-green-200"
                                }
                            ${proj.status == "on hold" && "bg-blue-100 text-blue-900"}`}
                            >
                                {proj.status}
                            </div>
                        </div>
                    </div>
                    <button className="cursor-pointer rounded-full text-[85%] ml-4 pl-2 pr-2 border border-gray-300 mb-3 ">
                        {proj.Type}
                    </button>
                    <p className="mb-3 text-gray-500 text-sm flex items-center ml-4">
                        <Calendar className="w-3.5 h-3.5" />
                        <span className="ml-1.5 text-[90%]">{proj.timeline}</span>
                    </p>
                    <div className="flex justify-between text-gray-500 text-sm ml-4 mr-5">
                        <h5>{constants.table.Progress}</h5>
                        <h5>{proj.progress}</h5>
                    </div>
                    <div className="relative mb-5 ml-3 mr-2">
                        <div
                            className={`absolute bg-orange-600  h-1.5 ${
                                proj.progress == "100%" ? "rounded-full" : "rounded-s"
                            }  z-1`}
                            style={{ width: proj.progress }}
                        ></div>
                        <div className="absolute bg-red-100 w-[100%] h-1.5 rounded-full "></div>
                    </div>

                    <div className="flex mb-5 justify-between  text-gray-500">
                        <div className="ml-4">
                            <div className="flex items-center text-[80%] ">
                                <BadgePercent className="w-3.5 h-3.5 mr-1" />
                                <span>{constants.table.Profitability}</span>
                            </div>
                            <p className="text-green-600 font-bold text-[100%]">{proj.profitability}</p>
                        </div>
                        <div className="mr-30 ml-">
                            <div className="flex justify-center items-center text-[80%]">
                                <Star className="w-3.5 h-3.5 mr-1" />
                                <span>{constants.table.NPS}</span>
                            </div>
                            <p className="text-green-600 font-bold">{proj.NPSValue}</p>
                        </div>
                    </div>
                    <div className=" border-b-1 mb-5 border-gray-300 w-full "></div>

                    <div className="flex justify-between items-center ml-4 mr-4">
                        <h5 className="text-[80%]">{constants.table.tableValues.JR_AL_CR}</h5>
                        {/* <button className="border border-green-600 rounded-full p-1 cursor-pointer"> */}
                        <Edit open={open} setOpen={setOpen} project={proj} />
                        {/* </button> */}

                        <Trash2 className="w-5 h-5 text-red-800" onClick={() => removeProject(proj.id,setdeletedProjectResponse)} />
                        <Link className="text-red-500 text-[80%]">{constants.table.View_details}</Link>
                    </div>
                </div>