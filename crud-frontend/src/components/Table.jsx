import axios from 'axios';
import { useState} from 'react';

export default function Table({ handleOpen, tableData, setTableData , searchTerm}) {
    const [error, setError] = useState(null);

    
     const filteredData = tableData.filter(client => 
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.job.toLowerCase().includes(searchTerm.toLowerCase())
    );


    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this client?");
        if (confirmDelete) {
            try {
                await axios.delete(`http://localhost:3000/api/clients/${id}`); // API call to delete client
                setTableData((prevData) => prevData.filter(client => client.id !== id)); // Update state
            } catch (err) {
                setError(err.message); // Handle any errors
            }
        }
    };



    return (
        <>  

            {error && <div className="alert alert-error">{error}</div>}

            <div className="overflow-x-auto mt-10 px-6">
            <table className="table w-full">
                {/* head */}
                <thead>
                <tr className="text-slate-400 uppercase text-xs tracking-wider">
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Job</th>
                    <th>Rate</th>
                    <th>Status</th>
                    <th className="text-center">Actions</th>
                </tr>
                </thead>
                <tbody className="hover">
                {/* row 1 */}

                {filteredData.map((client) => (
                <tr key={client.id}>
                    <th>{client.id}</th>
                    <td>{client.name}</td>
                    <td>{client.email}</td>
                    <td>{client.job}</td>
                    <td>{client.rate}</td>
                    <td className="text-center w-24">
                        <button className={`btn rounded-full w-20 ${client.isactive ? `btn-primary` : `btn-outline btn-primary`}`}>
                            {client.isactive ? 'Active' : 'Inactive'}
                        </button>
                    </td>
                    <td className="flex items-center justify-center gap-4">
                        <button onClick={() => handleOpen('edit', client)} className="btn btn-secondary">Update</button>
                        <button className="btn btn-accent"  onClick={() => handleDelete(client.id)}>Delete</button>
                    </td>

                </tr>
                ))}
               
                </tbody>
            </table>
            </div>
        </>
    )
}