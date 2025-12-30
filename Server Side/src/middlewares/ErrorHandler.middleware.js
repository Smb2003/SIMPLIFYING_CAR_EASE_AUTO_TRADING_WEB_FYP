const ErrorHandler = (err,req,res,next) => {
    const {statusCode,message,errors,stack} = err;

    return res.status(statusCode || 500).json({
        success: false,
        statusCode: statusCode || 500,
        message: message || "Internal Server Error",
        errors: errors || [],
        stack: process.env.NODE_ENV === "development" ? stack : undefined
    });
}
module.exports = ErrorHandler;