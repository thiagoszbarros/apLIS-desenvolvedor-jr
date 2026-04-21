class Response {
    async jsonResponse(res, data, status = 200) {
        res.status(status).json(data);
    }

    async errorResponse(res, error, status = 500) {
        res.status(status).json({ error: error.message || 'Ocorreu um erro.' });
    }
}

module.exports = new Response();