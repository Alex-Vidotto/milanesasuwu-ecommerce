import { useState } from 'react';

export const useForm = (initialState = {}, validateFn = null) => {
    const [form, setForm] = useState(initialState);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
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

        callbackAction();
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