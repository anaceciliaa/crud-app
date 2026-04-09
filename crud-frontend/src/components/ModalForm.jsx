import { useState, useEffect } from "react"

export default function ModalForm({ isOpen , onClose, mode, OnSubmit,clientData}) {
    const [rate, setRate] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [job, setJob] = useState('');
    const [status, setStatus] = useState(false);

    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const validateName = (value) => {
        if (!value.trim()){
            return "Nome é obrigatório";
        }if (value.trim().length < 3){
            return "Nome deve ter pelo menos 3 caracteres";
        }if (value.trim().length > 100){
            return "Nome muito longo (máx 100)";
        }
        return "";
    }

    const validateEmail = (value) => {
        if (!value.trim()){
            return "E-mail é obrigatório";
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)){
            return "E-mail inválido";
        }
        return "";
    }

    const validateRate = (value) => {
        if(!value.trim()){
            return "Rate é obrigatório";
        }
        const rateNum = Number(value);
        if(isNaN(rateNum)){
            return "Rate deve ser um número"
        }if(rateNum < 0) {
            return "Rate não pode ser negativo"
        }if(rateNum > 5000) {
            return "Rate muito alta (máx 5000)"
        }
        return "";
    }

    const validateJob = (value) => {
        if(!value.trim()){
            return "Profissão é obrigatória";
        }
        if(value.trim().length < 2){
            return "Profissão muito curta";
        }
        if(value.trim().length > 100){
            return "Profissão muito longa";
        }
        return "";
    }

    const handleNameChange = (e) => {
        const value = e.target.value;
        setName(value);
        const error = validateName(value);
        setErrors(prev => ({ ...prev, name: error }));
    }

    const handleNameBlur = () => {
        setTouched(prev => ({ ...prev, name: true }));
        const error = validateName(name);
        setErrors(prev => ({ ...prev, name: error }));
    }

    const handleEmailChange = (e) => {
        const value = e.target.value;
        setEmail(value);
        const error = validateEmail(value);
        setErrors(prev => ({ ...prev, email: error }));
    }

    const handleEmailBlur = () => {
        setTouched(prev => ({ ...prev, email: true }));
        const error = validateEmail(email);
        setErrors(prev => ({ ...prev, email: error }));
    }

    const handleJobChange = (e) => {
        const value = e.target.value;
        setJob(value);
        const error = validateJob(value);
        setErrors(prev => ({ ...prev, job: error }));
    }

    const handleJobBlur = () => {
        setTouched(prev => ({ ...prev, job: true }));
        const error = validateJob(job);
        setErrors(prev => ({ ...prev, job: error }));
    }

    const handleRateChange = (e) => {
        const value = e.target.value;
        setRate(value);
        const error = validateRate(value);
        setErrors(prev => ({ ...prev, rate: error }));
    }

    const handleRateBlur = () => {
        setTouched(prev => ({ ...prev, rate: true }));
        const error = validateRate(rate);
        setErrors(prev => ({ ...prev, rate: error }));
    }

    const handleStatusChange = (e) => {
        setStatus(e.target.value === 'Active');
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        setTouched({
            name: true,
            email: true,
            job: true,
            rate: true
        });

        const nameError = validateName(name);
        const emailError = validateEmail(email);
        const jobError = validateJob(job);
        const rateError = validateRate(rate);

        setErrors({
            name: nameError,
            email: emailError,
            job: jobError,
            rate: rateError
        });

        const hasErrors = nameError || emailError || jobError || rateError;

        if(!hasErrors) {
            try {
                const clientData = {
                    name, 
                    email,
                    job, 
                    rate: Number(rate),
                    isactive: status
                };
                await OnSubmit(clientData);
                onClose();
            } catch (err) {
                console.error("Error adding client", err);
            }
        }
    }

    useEffect(() => {
        if (mode === 'edit' && clientData) {
            setName(clientData.name);
            setEmail(clientData.email);
            setJob(clientData.job);
            setRate(clientData.rate);
            setStatus(clientData.isActive); // Assuming isActive is a boolean
        } else {
            // Reset fields when adding a new client
            setName('');
            setEmail('');
            setJob('');
            setRate('');
            setStatus(false);
            setErrors({});
            setTouched({});
        }
    }, [mode, clientData, isOpen]);

    if (!isOpen) return null;


    return (
        <>
        <dialog id="my_modal_3" className="modal" open={isOpen}>
            <div className="modal-box">
                <h3 className="font-bold text-lg py-4">{mode === 'edit' ? 'Edit Client' : 'Client Details'}</h3>
                
                <form onSubmit={handleSubmit}>
                    {/* Campo Name com erro */}
                    <div className="my-4">
                        <label className="input w-full input-bordered flex items-center gap-2">
                            Name
                            <input 
                                type="text" 
                                className="grow" 
                                value={name}
                                onChange={handleNameChange}
                                onBlur={handleNameBlur}
                            />
                        </label>
                        {touched.name && errors.name && (
                            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                        )}
                    </div>

                    {/* Campo Email com erro */}
                    <div className="my-4">
                        <label className="input w-full input-bordered flex items-center gap-2">
                            Email
                            <input 
                                type="text" 
                                className="grow" 
                                value={email}
                                onChange={handleEmailChange}
                                onBlur={handleEmailBlur}
                            />
                        </label>
                        {touched.email && errors.email && (
                            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                        )}
                    </div>

                    {/* Campo Job com erro */}
                    <div className="my-4">
                        <label className="input w-full input-bordered flex items-center gap-2">
                            Job
                            <input 
                                type="text" 
                                className="grow" 
                                value={job}
                                onChange={handleJobChange}
                                onBlur={handleJobBlur}
                            />
                        </label>
                        {touched.job && errors.job && (
                            <p className="text-red-500 text-sm mt-1">{errors.job}</p>
                        )}
                    </div>

                    {/* Rate e Status */}
                    <div className="flex mb-4 justify-between my-4 gap-4">
                        <div className="flex-1">
                            <label className="input input-bordered flex items-center gap-2">
                                Rate
                                <input 
                                    type="number" 
                                    className="grow" 
                                    value={rate}
                                    onChange={handleRateChange}
                                    onBlur={handleRateBlur}
                                />
                            </label>
                            {touched.rate && errors.rate && (
                                <p className="text-red-500 text-sm mt-1">{errors.rate}</p>
                            )}
                        </div>
                        
                        <div className="flex-1">
                            <select 
                                value={status ? 'Active' : 'Inactive'} 
                                className="select select-bordered w-full" 
                                onChange={handleStatusChange}
                            >
                                <option value="Inactive">Inactive</option>
                                <option value="Active">Active</option>
                            </select>
                        </div>
                    </div>

                    <button type="button" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={onClose}>✕</button>
                    
                    <button 
                        type="submit" 
                        className="btn btn-success w-full mt-4"
                        disabled={Object.values(errors).some(error => error !== '')}
                    >
                        {mode === 'edit' ? 'Save Changes' : 'Add Client'}
                    </button>
                </form>
            </div>
        </dialog>
        </>
    )
}