import { Link } from 'react-router-dom'
import ArrowIcon from '../assets/arrow.png'
import todayIcon from '../assets/today.png'
import calendarIcon from '../assets/calendar.png'
import addTask from '../assets/add.png'
export function Task(){
    return(
        <>
            <div className="mt-1">
                <Link to="/add">
                    <ul className=''>
                        <div className='flex justify-between items-center'>
                            <div className='flex justify-between items-center gap-3'>
                                <img src={addTask} alt="menu" width={15} height={10} />
                                <li className='text-[15px]'>Add Task</li>
                            </div>
                            <p className='text-[10px]'></p>
                        </div>
                    </ul>
                </Link>
                
            </div>
            <div className="mt-1">
                <Link to="/upcoming">
                    <ul className=''>
                        <div className='flex justify-between items-center'>
                            <div className='flex justify-between items-center gap-3'>
                                <img src={ArrowIcon} alt="menu" width={15} height={10} />
                                <li className='text-[15px]'>Upcoming</li>
                            </div>
                            <p className='text-[10px]'>20</p>
                        </div>
                    </ul>
                </Link>
                
            </div>
            <div className="mt-1">
                <Link to="/today">
                    <ul className=''>
                        <div className='flex justify-between items-center'>
                            <div className='flex justify-between items-center gap-3'>
                                <img src={todayIcon} alt="menu" width={15} height={10} />
                                <li className='text-[15px]'>Today</li>
                            </div>
                            <p className='text-[10px]'>5</p>
                        </div>
                    </ul>
                </Link>
                
            </div>
            <div className="mt-1">
                <Link to="/calendar">
                    <ul className=''>
                        <div className='flex justify-between items-center'>
                            <div className='flex justify-between items-center gap-3'>
                                <img src={calendarIcon} alt="menu" width={15} height={10} />
                                <li className='text-[15px]'>Calendar</li>
                            </div>
                            <p className='text-[10px]'>20</p>
                        </div>
                    </ul>
                </Link>
                
            </div>
        </>
    );
}