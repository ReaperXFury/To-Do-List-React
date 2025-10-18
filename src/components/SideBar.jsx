import MenuIcon from '../assets/menu-icon.png'
import { Task } from './Task'

export function SideBar(){
    return (
        <div className="bg-gray-100 h-screen w-[300px] px-[20px] flex flex-col gap-3">
            <div className="flex items-center justify-between py-[10px] px-[5px] ">
                <h1 className='text-xl'>Sani To_Do</h1>
                <img src={MenuIcon} alt="menu" width={20} height={20} className='cursor-pointer'/>
            </div>
            <input type="text" placeholder='Search' className='border border-gray-200 py-2 w-full p-5 rounded-2xl'/>
            <h4 className='text-[10px] font-bold text-gray-600 mt-2'>TASKS</h4>
            <Task />
        </div>
    )
}