import React, { useState, use } from 'react';
import { toast } from 'react-toastify';


const Body = ({ dataPromise }) => {
    
    const cardData = use(dataPromise);

    const [tasksStatus, setTasksStatus] = useState([]); 
    const [resolvedTasks, setResolvedTasks] = useState([]); 

  
    const handleCardClick = (ticket) => {
        const isExist = tasksStatus.find(item => item.id === ticket.id);
        const isResolved = resolvedTasks.find(item => item.id === ticket.id);
        
        if (!isExist && !isResolved) {
            setTasksStatus([...tasksStatus, ticket]);
           
            toast.success("Done!")
        } else {
            toast.success("Done!")
        }
    };

   
    const handleComplete = (ticket) => {
       
        const remainingTasks = tasksStatus.filter(item => item.id !== ticket.id);
        setTasksStatus(remainingTasks);

        
        setResolvedTasks([...resolvedTasks, ticket]);
        
      
        toast.success("Sucessfull")
    };

    return (
        <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-700">
            
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg p-10 text-white text-center shadow-lg relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-2xl font-medium mb-2">In-Progress</h3>
                        <p className="text-6xl font-bold">{tasksStatus.length}</p>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10"></div>
                </div>

                <div className="bg-gradient-to-r from-teal-500 to-emerald-600 rounded-lg p-10 text-white text-center shadow-lg relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-2xl font-medium mb-2">Resolved</h3>
                        <p className="text-6xl font-bold">{resolvedTasks.length}</p>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10"></div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                
              
                <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-6 text-slate-800">Customer Tickets</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {cardData.map((ticket) => (
                            <div 
                                key={ticket.id} 
                                onClick={() => handleCardClick(ticket)}
                                className="card bg-white shadow-sm border border-slate-100 p-5 rounded-none cursor-pointer hover:border-indigo-300 transition-colors"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-lg leading-tight w-3/4">{ticket.title}</h3>
<div className={`badge badge-outline border-none rounded-2xl py-3 px-4 font-semibold text-xs bg-opacity-20 
    ${ticket.status === 'Open' ? 'bg-green-500 text-green-700' : 
      ticket.status === 'In-Progress' ? 'bg-yellow-200 text-yellow-700' : 'bg-yellow-200 text-yellow-700'}`}>
    ● {ticket.status || 'Open'}
</div>
                                </div>
                                <p className="text-sm text-slate-500 mb-6 line-clamp-2">{ticket.description}</p>
                                <div className="flex justify-between items-center mt-auto">
                                    <div className="flex gap-2">
                                        <span className="text-xs font-bold text-slate-400">{ticket.id}</span>
                                        <span className={`text-xs font-bold ${ticket.priority === 'HIGH PRIORITY' ? 'text-red-500' : ticket.priority === 'MEDIUM PRIORITY' ? 'text-yellow-500' : 'text-green-500'}`}>
                                            {ticket.priority}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-500">
                                        <span className="text-sm">{ticket.customer || ticket.user}</span>
                                        <div className="flex items-center gap-1 text-xs">
                                            <span className="bg-slate-100 p-1 rounded">📅</span>
                                            {ticket.createdAt || ticket.date}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

               
                <div className="w-full lg:w-80">
                    <h2 className="text-2xl font-bold mb-6 text-slate-800">Task Status</h2>
                    <div className="space-y-4">
                        {tasksStatus.length === 0 ? (
                            <p className="text-slate-400 text-sm">Select a ticket to add to Task Status</p>
                        ) : (
                            tasksStatus.map((task) => (
                                <div key={task.id} className="bg-white p-4 shadow-sm border border-slate-100">
                                    <h4 className="font-bold mb-4 text-sm">{task.title}</h4>
                                    <button 
                                        onClick={(e) => {
                                            e.stopPropagation(); 
                                            handleComplete(task);
                                        }}
                                        className="btn btn-success btn-sm btn-block text-white no-animation capitalize font-bold"
                                    >
                                        Complete
                                    </button>
                                </div>
                            ))
                        )}

                       
                        <div className="mt-8 border-t pt-6">
                            <h3 className="text-xl font-bold mb-4 text-slate-800">Resolved Task</h3>
                            <div className="space-y-3">
                                {resolvedTasks.length === 0 ? (
                                    <p className="text-slate-400 italic text-sm">No resolved tasks yet.</p>
                                ) : (
                                    resolvedTasks.map(res => (
                                        <div key={res.id} className="p-3 bg-green-50 border border-green-100 rounded text-sm shadow-sm">
                                            <p className="font-bold text-green-700">{res.title}</p>
                                            <span className="text-xs text-slate-400"> {res.id}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Body;