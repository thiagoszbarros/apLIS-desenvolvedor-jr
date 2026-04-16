<?php
class I18n {
    private static $translations = [];
    private static $lang = 'pt';

    public static function init() {
        $lang = $_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? 'pt';
        self::$lang = str_starts_with($lang, 'pt') ? 'pt' : 'en';
        $file = __DIR__ . "/../i18n/" . self::$lang . '.json';
        if (file_exists($file)) {
            self::$translations = json_decode(file_get_contents($file), true) ?? [];
        }
    }

    public static function get($key) {
        if (empty(self::$translations)) {
            self::init();
        }
        return self::$translations[$key] ?? $key;
    }
}
