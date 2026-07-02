/**
 * Utilitarios para estandarizar las respuestas del API
 * Versión corregida para ES Modules
 */

export const successResponse = (res, message = 'Operación exitosa', data = {}, statusCode = 200) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data
    });
};

export const errorResponse = (res, message = 'Error interno del servidor', statusCode = 500, errors = null) => {
    // Log del error en consola para desarrollo
    console.error(`[API ERROR] ${message}`, errors || '');

    return res.status(statusCode).json({
        success: false,
        message,
        errors: errors
    });
};