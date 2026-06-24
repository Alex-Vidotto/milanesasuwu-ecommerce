export const validarLogin = (valores) => {
    const errores = {};
    if (!valores.email) {
        errores.email = 'El correo electrónico es obligatorio.';
    } else if (!valores.email.includes('@')) {
        errores.email = 'El formato del email no es válido (falta @).';
    }

    if (!valores.password) {
        errores.password = 'La contraseña es obligatoria.';
    } else if (valores.password.length < 6) {
        errores.password = 'Debe tener un mínimo de 6 caracteres.';
    }
    return errores;
};

export const validarRegistro = (valores) => {
    const errores = {};
    if (!valores.nombre?.trim()) errores.nombre = 'El nombre es obligatorio.';

    if (!valores.email) {
        errores.email = 'El correo electrónico es obligatorio.';
    } else if (!valores.email.includes('@')) {
        errores.email = 'El formato del email no es válido (falta @).';
    }

    if (!valores.password) {
        errores.password = 'La contraseña es obligatoria.';
    } else if (valores.password.length < 6) {
        errores.password = 'Debe tener un mínimo de 6 caracteres.';
    }

    if (valores.password !== valores.confirmPassword) {
        errores.confirmPassword = 'Las contraseñas ingresadas no coinciden.';
    }
    return errores;
};
