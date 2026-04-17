const { translate, resolveLocale } = require('../config/i18n');

module.exports = (req, res, next) => {
    req.locale = resolveLocale(req.headers['accept-language']);
    req.t = (key) => translate(req.locale, key);
    next();
};
