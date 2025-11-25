import { collection, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../firebase";


export const getProjectDetails = async (setDisplayProject) => {
        try {
            const querySnapshot = await getDocs(collection(db, "projectDetails"));
            const allProjects = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
            setDisplayProject(allProjects);
        } catch (error) {
            console.log(error);
        }
    };

export const searchDocument = async (setDisplayProject,searchDoc) => {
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

export const toViewAsCard = (setCardView) => {
        setCardView(true);
    };

export const toViewAsTable = (setCardView) => {
        setCardView(false);
    };        


export const removeProject = async (projectId,setdeletedProjectResponse) => {
        try {
            const response = await deleteDoc(doc(db, "projectDetails", projectId));
            setdeletedProjectResponse(response);
        } catch (error) {
            console.log(error);
        }
    };    


export const updateProject = async (projectDetails,projectId,setUpdatedProjectResponse,setOpen) => {
    const {projName,clientName,OwnerName,Type,status,progress,timeline,profitability,NPSValue}=projectDetails
        try {
            const projectRef = doc(db, "projectDetails", projectId);
            await updateDoc(projectRef, {
                projName,
                clientName,
                OwnerName,
                Type,
                status,
                progress,
                timeline,
                profitability,
                NPSValue,
            });
            console.log("Project updated successfully!");
            setUpdatedProjectResponse(projectDetails);
            setOpen(false);
        } catch (error) {
            console.error("Error updating project:", error);
        }
    };    


export const getUsers = async (setAllUsers,setAllTypes) => {
        try {
            const querySnapshot = await getDocs(collection(db, "projectDetails"));
            const allProjects = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
            const clients = allProjects.map((users) => users.clientName);
            setAllUsers(clients);
            const types = allProjects.map((users) => users.Type);
            setAllTypes(types);
        } catch (error) {
            console.log(error);
        }
    };  
    
    
export   const addProject = async (projectDetails,setAddedProjectResponse,setProjectDetails,setOpen) => {
        const collectionRef = collection(db, "projectDetails");
        const { projName, clientName, OwnerName, Type ,timeline,profitability,progress,NPSValue} = projectDetails;
        if (projName && clientName && OwnerName && Type &&timeline &&profitability &&progress && NPSValue) {
            try {
                const response = await addDoc(collectionRef, projectDetails);
                console.log(response);
                setAddedProjectResponse(response);
                setProjectDetails({
                    projName: "",
                    cleintName: "",
                    OwnerName: "",
                    Type: "",
                    status: "",
                    progress: "",
                    timeline: "",
                    profitability: "",
                    NPSValue: "",
                });
                setOpen(false);
            } catch (error) {
                console.log(error);
            }
        }
    };    