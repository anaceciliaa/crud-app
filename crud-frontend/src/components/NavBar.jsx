export default function NavBar({ onOpen, onSearch}) {
    const handleSearchChange = (event) => {
        onSearch(event.target.value); 
    };

    return (
        <div className="flex items-center justify-between bg-base-100 p-4 mt-4 px-10 w-full"> 
            <div className="flex-none">
                <a className="text-xl font-bold px-4">Clients</a>
            </div>

            <div className="flex-1 flex justify-center mx-10">
                <div className="form-control w-full max-w-2xl"> 
                    <input 
                        type="text" 
                        placeholder="Search by name, email or job..." 
                        onChange={handleSearchChange} 
                        className="input input-bordered w-full h-12" 
                    />
                </div>
            </div>

            <div className="flex-none">
                <button className="btn btn-primary px-8" onClick={onOpen}>
                    Add Client
                </button>
            </div>
        </div>
        )
}