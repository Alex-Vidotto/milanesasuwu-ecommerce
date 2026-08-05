import { useState } from 'react';

export const useForm = (initialState = {}, validateFn = null) => {//parametro de campos initialState y de validacion
    const [form, setForm] = useState(initialState);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => { //se actualiza por cada cambio del input
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value
        });

        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
    };

    const handleSubmit = (e, callbackAction) => {
        e.preventDefault();

        if (validateFn) {
            const validationErrors = validateFn(form);
            setErrors(validationErrors);

            if (Object.keys(validationErrors).length > 0) {
                return;
            }
        }

        callbackAction(); //si no hay errores resliza el callback action pasando los datos al formulario ejemplo login
    };

    const resetForm = () => {
        setForm(initialState);
        setErrors({});
    };

    return {
        form,
        errors,
        handleChange,
        handleSubmit,
        resetForm
    };
};

//se usa en todos los formularios