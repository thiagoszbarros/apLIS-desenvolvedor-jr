const { translate, DEFAULT_LOCALE } = require('../config/i18n');

module.exports = (err, req, res, next) => {
    console.error(err.message);

    const locale = req.locale || DEFAULT_LOCALE;
    const status = err.status || 500;
    const key = err.isAppError ? err.key : 'erro_interno';

    res.status(status).json({ error: translate(locale, key) });
};
