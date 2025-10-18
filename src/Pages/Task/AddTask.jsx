import { SideBar } from "../../components/SideBar";
import addIcon from '../../assets/plus.png'
import { TaskList } from './TaskList'

export function AddTask(){
    return(
        <>
            <div className="flex">
                <SideBar />
                <div className="flex-1 p-6 ">
                    <div>
                        <img src={addIcon} alt="add" width={20} className="absolute top-[43px] left-[338px] opacity-80"/>
                        <button className="border bg-white py-4 pl-[40px] pr-[20px] rounded-[20px] cursor-pointer   ">Add New Task</button>
                    </div>
                    <div className="mt-5 flex flex-col gap-3">
                        <h1 className="text-3xl">To Do</h1>
                        <div className="ml-7 w-[90%] h-[80px] rounded-2xl flex items-center justify-between ">
                            <h1 className="text-[20px]">Finish</h1>
                            <h1 className="text-[20px]">Tasks</h1>
                            <h1 className="text-[20px] ">Actions</h1>
                            
                        </div>
                        <TaskList />
                    </div>
                    
                </div>
            </div>
            
        </>
        
    );
}