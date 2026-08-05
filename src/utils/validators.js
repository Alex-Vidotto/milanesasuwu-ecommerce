//logica pura, se lo pasa como segundo parametro al useform

export const validarLogin = (valores) => {
    const errores = {};
    const errorEmail = validarEmail(valores.email);
    if (errorEmail) errores.email = errorEmail;

    if (!valores.password) {
        errores.password = 'La contraseña es obligatoria.';
    }
    return errores;
};

export const validarRegistro = (valores) => {
    const errores = {};
    if (!valores.nombre?.trim()) errores.nombre = 'El nombre es obligatorio.';

    const errorEmail = validarEmail(valores.email);
    if (errorEmail) errores.email = errorEmail;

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

export const validarContacto = (valores) => {
    const errores = {};

    if (!valores.nombre?.trim()) {
        errores.nombre = 'El nombre es obligatorio.';
    }

    const errorEmail = validarEmail(valores.email);
    if (errorEmail) errores.email = errorEmail;

    if (!valores.asunto?.trim()) {
        errores.asunto = 'El asunto es obligatorio.';
    }

    if (!valores.mensaje?.trim()) {
        errores.mensaje = 'El mensaje no puede estar vacio.';
    }

    return errores;//devuelve un clave valor vacio si no hay errores
};

const validarEmail = (email) => {
    if (!email) return 'El correo es obligatorio.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'El formato del email no es válido.';
    return null;
};