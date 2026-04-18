<?php

namespace App\config;

class I18n
{
    private static array $locales = ['pt-BR', 'en'];
    private static string $defaultLocale = 'pt-BR';
    private static array $translations = [];

    public static function resolveLocale(?string $acceptLanguage): string
    {
        if (!$acceptLanguage) {
            return self::$defaultLocale;
        }

        foreach (self::$locales as $locale) {
            if (stripos($acceptLanguage, $locale) !== false) {
                return $locale;
            }
            $lang = explode('-', $locale)[0];
            if (stripos($acceptLanguage, $lang) !== false) {
                return $locale;
            }
        }

        return self::$defaultLocale;
    }

    public static function translate(string $locale, string $key): string
    {
        if (!isset(self::$translations[$locale])) {
            $file = __DIR__ . '/../locales/' . $locale . '.json';
            if (!file_exists($file)) {
                $file = __DIR__ . '/../locales/' . self::$defaultLocale . '.json';
            }
            self::$translations[$locale] = json_decode(file_get_contents($file), true);
        }

        return self::$translations[$locale][$key] ?? $key;
    }
}
