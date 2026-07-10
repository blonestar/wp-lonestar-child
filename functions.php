<?php

if (!defined('ABSPATH')) {
    exit;
}

add_action('after_setup_theme', 'lonestar_child_setup');
add_action('wp_enqueue_scripts', 'lonestar_child_enqueue_assets', 30);

/**
 * Load child translations.
 *
 * @return void
 */
function lonestar_child_setup()
{
    load_child_theme_textdomain('lonestar-child', get_stylesheet_directory() . '/languages');
}

/**
 * Enqueue the independent child Vite entry.
 *
 * @return void
 */
function lonestar_child_enqueue_assets()
{
    $root = untrailingslashit(get_stylesheet_directory());
    $uri = untrailingslashit(get_stylesheet_directory_uri());
    $dev_mode = in_array(strtolower((string) getenv('LONESTAR_CHILD_VITE_DEV')), array('1', 'true', 'yes', 'on'), true);

    if ($dev_mode) {
        wp_enqueue_script('lonestar-child-vite-client', 'http://localhost:3001/@vite/client', array(), null, true);
        wp_script_add_data('lonestar-child-vite-client', 'type', 'module');
        wp_enqueue_script('lonestar-child-main', 'http://localhost:3001/main.js', array('lonestar-child-vite-client'), null, true);
        wp_script_add_data('lonestar-child-main', 'type', 'module');
        return;
    }

    $manifest_path = $root . '/dist/manifest.json';
    $manifest = is_readable($manifest_path) ? json_decode((string) file_get_contents($manifest_path), true) : null;
    $entry = is_array($manifest) && isset($manifest['main.js']) && is_array($manifest['main.js']) ? $manifest['main.js'] : null;
    if (is_array($entry) && !empty($entry['file'])) {
        foreach (isset($entry['css']) && is_array($entry['css']) ? $entry['css'] : array() as $index => $css_file) {
            $path = $root . '/dist/' . ltrim((string) $css_file, '/');
            wp_enqueue_style('lonestar-child-main-' . (int) $index, $uri . '/dist/' . ltrim((string) $css_file, '/'), array(), file_exists($path) ? filemtime($path) : null);
        }

        $script_path = $root . '/dist/' . ltrim((string) $entry['file'], '/');
        wp_enqueue_script('lonestar-child-main', $uri . '/dist/' . ltrim((string) $entry['file'], '/'), array(), file_exists($script_path) ? filemtime($script_path) : null, true);
        wp_script_add_data('lonestar-child-main', 'type', 'module');
        return;
    }

    $fallback = $root . '/assets/css/styles.css';
    if (is_readable($fallback)) {
        wp_enqueue_style('lonestar-child-main', $uri . '/assets/css/styles.css', array(), filemtime($fallback));
    }
}
