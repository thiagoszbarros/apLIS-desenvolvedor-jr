class Response {
    json(response, data, status = 200) {
        response.status(status).json(data);
    }

    error(response, message, status = 500) {
        response.status(status).json({
            data: null,
            errors: [message]
        });
    }
}

module.exports = new Response();